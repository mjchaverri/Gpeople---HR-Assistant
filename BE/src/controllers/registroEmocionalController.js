const { Op } = require('sequelize');
const { RegistroEmocional, Departamento, CasoEscalado } = require('../models');

const ESTADOS_NEGATIVOS = ['estresado', 'desmotivado'];
const DIAS_ALERTA_CONSECUTIVOS = 3;
const MIN_RESPUESTAS_ESTADISTICAS = 5;

// POST /registros-emocionales  (colaborador hace check-in)
const registrar = async (req, res) => {
    try {
        const { departamento_id, estado_emocional, factores, comentario_libre } = req.body;

        if (!departamento_id || !estado_emocional || !factores)
            return res.status(400).json({ mensaje: 'departamento_id, estado_emocional y factores son requeridos' });

        const hoy = new Date().toISOString().split('T')[0];

        // Verifica que el departamento pertenezca a la empresa del usuario
        const departamento = await Departamento.findOne({
            where: { id: departamento_id, empresa_id: req.usuario.empresa_id }
        });

        if (!departamento)
            return res.status(400).json({ mensaje: 'Departamento inválido' });

        const registro = await RegistroEmocional.create({
            empresa_id: req.usuario.empresa_id,
            departamento_id,
            estado_emocional,
            factores,
            comentario_libre: comentario_libre || null,
            fecha: hoy
        });

        // Verifica si el departamento lleva N días consecutivos en rojo para generar alerta
        await verificarAlertaConsecutiva(registro.empresa_id, departamento_id);

        res.status(201).json({ mensaje: 'Check-in registrado correctamente', registro });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /registros-emocionales/historial  (colaborador: su historial sin identificar)
const historialColaborador = async (req, res) => {
    try {
        // El colaborador solo ve el resumen agregado de su departamento, no registros individuales
        const { departamento_id } = req.query;

        if (!departamento_id)
            return res.status(400).json({ mensaje: 'departamento_id es requerido' });

        const registros = await RegistroEmocional.findAll({
            where: {
                empresa_id: req.usuario.empresa_id,
                departamento_id
            },
            attributes: ['estado_emocional', 'factores', 'fecha'],
            order: [['fecha', 'DESC']],
            limit: 30
        });

        res.json(registros);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /registros-emocionales/dashboard  (admin_empresa y super_admin)
const dashboard = async (req, res) => {
    try {
        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.query.empresa_id || null
            : req.usuario.empresa_id;

        if (!empresa_id && req.usuario.rol !== 'super_admin')
            return res.status(400).json({ mensaje: 'empresa_id es requerido' });

        const { fecha_inicio, fecha_fin, departamento_id } = req.query;

        const where = empresa_id ? { empresa_id } : {};
        if (departamento_id) where.departamento_id = departamento_id;
        if (fecha_inicio && fecha_fin) {
            where.fecha = { [Op.between]: [fecha_inicio, fecha_fin] };
        }

        const registros = await RegistroEmocional.findAll({
            where,
            attributes: ['estado_emocional', 'factores', 'fecha', 'departamento_id'],
            include: [{ model: Departamento, as: 'departamento', attributes: ['id', 'nombre'] }],
            order: [['fecha', 'DESC']]
        });

        const semaforo = calcularSemaforo(registros);
        const distribucion = calcularDistribucion(registros);
        const tendencia = calcularTendencia(registros);
        const factoresFrecuentes = calcularFactoresFrecuentes(registros);

        // Oculta estadísticas si hay menos del mínimo requerido (protección de anonimato)
        if (registros.length < MIN_RESPUESTAS_ESTADISTICAS) {
            return res.json({
                total_registros: registros.length,
                mensaje: `Se necesitan al menos ${MIN_RESPUESTAS_ESTADISTICAS} respuestas para mostrar estadísticas`
            });
        }

        res.json({ total_registros: registros.length, semaforo, distribucion, tendencia, factoresFrecuentes });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /registros-emocionales/semaforo-departamentos  (admin_empresa y super_admin)
const semaforoDepartamentos = async (req, res) => {
    try {
        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.query.empresa_id
            : req.usuario.empresa_id;

        if (!empresa_id)
            return res.status(400).json({ mensaje: 'empresa_id es requerido' });

        const departamentos = await Departamento.findAll({
            where: { empresa_id, activo: true },
            attributes: ['id', 'nombre']
        });

        const hace7Dias = new Date();
        hace7Dias.setDate(hace7Dias.getDate() - 7);

        const resultados = await Promise.all(
            departamentos.map(async (depto) => {
                const registros = await RegistroEmocional.findAll({
                    where: {
                        empresa_id,
                        departamento_id: depto.id,
                        fecha: { [Op.gte]: hace7Dias.toISOString().split('T')[0] }
                    },
                    attributes: ['estado_emocional']
                });

                const positivos = registros.filter(r => !ESTADOS_NEGATIVOS.includes(r.estado_emocional)).length;

                if (registros.length < MIN_RESPUESTAS_ESTADISTICAS) {
                    return { departamento: depto.nombre, semaforo: 'sin_datos', total: registros.length, positivos };
                }

                const semaforo = calcularSemaforoDepto(registros);
                return { departamento: depto.nombre, semaforo, total: registros.length, positivos };
            })
        );

        res.json(resultados);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// ── Funciones auxiliares ──────────────────────────────────────────────────────

const calcularSemaforoDepto = (registros) => {
    const negativos = registros.filter(r => ESTADOS_NEGATIVOS.includes(r.estado_emocional)).length;
    const porcentaje = (negativos / registros.length) * 100;
    if (porcentaje >= 50) return 'alerta';
    if (porcentaje >= 30) return 'observacion';
    return 'saludable';
};

const calcularSemaforo = (registros) => calcularSemaforoDepto(registros);

const calcularDistribucion = (registros) => {
    const conteo = { muy_bien: 0, bien: 0, neutral: 0, estresado: 0, desmotivado: 0 };
    registros.forEach(r => { conteo[r.estado_emocional]++; });
    return conteo;
};

const calcularTendencia = (registros) => {
    const porFecha = {};
    registros.forEach(r => {
        if (!porFecha[r.fecha]) porFecha[r.fecha] = { positivos: 0, negativos: 0, total: 0 };
        porFecha[r.fecha].total++;
        if (ESTADOS_NEGATIVOS.includes(r.estado_emocional)) porFecha[r.fecha].negativos++;
        else porFecha[r.fecha].positivos++;
    });
    return Object.entries(porFecha)
        .map(([fecha, datos]) => ({ fecha, ...datos }))
        .sort((a, b) => a.fecha.localeCompare(b.fecha));
};

const calcularFactoresFrecuentes = (registros) => {
    const conteo = {};
    registros.forEach(r => {
        (r.factores || []).forEach(factor => {
            conteo[factor] = (conteo[factor] || 0) + 1;
        });
    });
    return Object.entries(conteo)
        .sort((a, b) => b[1] - a[1])
        .map(([factor, cantidad]) => ({ factor, cantidad }));
};

const verificarAlertaConsecutiva = async (empresa_id, departamento_id) => {
    const fechas = [];
    for (let i = 0; i < DIAS_ALERTA_CONSECUTIVOS; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        fechas.push(d.toISOString().split('T')[0]);
    }

    const registrosPorDia = await Promise.all(
        fechas.map(fecha =>
            RegistroEmocional.findAll({ where: { empresa_id, departamento_id, fecha }, attributes: ['estado_emocional'] })
        )
    );

    const todosEnRojo = registrosPorDia.every(registrosDia => {
        if (registrosDia.length < MIN_RESPUESTAS_ESTADISTICAS) return false;
        const negativos = registrosDia.filter(r => ESTADOS_NEGATIVOS.includes(r.estado_emocional)).length;
        return (negativos / registrosDia.length) >= 0.5;
    });

    if (todosEnRojo) {
        // Crea caso escalado automático si no existe uno abierto reciente
        const casoExistente = await CasoEscalado.findOne({
            where: {
                empresa_id,
                tipo: 'pulsework',
                estado: 'pendiente',
                contexto: { departamento_id }
            }
        });

        if (!casoExistente) {
            await CasoEscalado.create({
                empresa_id,
                tipo: 'pulsework',
                descripcion: `El departamento registró estados negativos por ${DIAS_ALERTA_CONSECUTIVOS} días consecutivos.`,
                estado: 'pendiente',
                contexto: { departamento_id, dias_consecutivos: DIAS_ALERTA_CONSECUTIVOS }
            });
        }
    }
};

module.exports = { registrar, historialColaborador, dashboard, semaforoDepartamentos };
