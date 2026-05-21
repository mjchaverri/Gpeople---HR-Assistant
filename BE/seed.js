require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, Usuario, Empresa } = require('./src/models');

async function seed() {
    try {
        await sequelize.authenticate();
        console.log('Conectado a la base de datos.');
        await sequelize.sync({ alter: true });
        console.log('Tablas sincronizadas.');

        // ── Super Admin ──────────────────────────────────────────────────────────
        const superAdminEmail = 'super@gpeople.com';
        const existeSuperAdmin = await Usuario.findOne({ where: { email: superAdminEmail } });

        if (!existeSuperAdmin) {
            const password_hash = await bcrypt.hash('Admin2026!', 10);
            await Usuario.create({
                nombre: 'Super Admin',
                email: superAdminEmail,
                password_hash,
                rol: 'super_admin',
                empresa_id: null,
                departamento_id: null,
                activo: true
            });
            console.log('✓ Super Admin creado');
            console.log('  Email:    super@gpeople.com');
            console.log('  Password: Admin2026!');
        } else {
            console.log('- Super Admin ya existe, omitiendo.');
        }

        // ── Empresa demo ─────────────────────────────────────────────────────────
        const empresaDemo = await Empresa.findOne({ where: { nombre: 'Garnier & Garnier' } });
        let empresa;

        if (!empresaDemo) {
            empresa = await Empresa.create({ nombre: 'Garnier & Garnier', activa: true });
            console.log('✓ Empresa demo creada: Garnier & Garnier');
        } else {
            empresa = empresaDemo;
            console.log('- Empresa demo ya existe, omitiendo.');
        }

        // ── Admin empresa demo ───────────────────────────────────────────────────
        const adminEmail = 'admin@gpeople.com';
        const existeAdmin = await Usuario.findOne({ where: { email: adminEmail } });

        if (!existeAdmin) {
            const password_hash = await bcrypt.hash('Admin2026!', 10);
            await Usuario.create({
                nombre: 'Admin Empresa',
                email: adminEmail,
                password_hash,
                rol: 'admin_empresa',
                empresa_id: empresa.id,
                departamento_id: null,
                activo: true
            });
            console.log('✓ Admin empresa creado');
            console.log('  Email:    admin@gpeople.com');
            console.log('  Password: Admin2026!');
        } else {
            console.log('- Admin empresa ya existe, omitiendo.');
        }

        console.log('\n✅ Seed completado. Podés iniciar sesión con las credenciales anteriores.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error en seed:', error.message);
        process.exit(1);
    }
}

seed();
