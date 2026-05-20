import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import LayoutColaborador from '../layouts/LayoutColaborador';
import LayoutAdmin from '../layouts/LayoutAdmin';

// Páginas públicas
import Login from '../pages/Login';
import Registro from '../pages/Registro';
import NoAutorizado from '../pages/NoAutorizado';

// Páginas colaborador
import InicioColaborador from '../pages/colaborador/InicioColaborador';
import MiBienestar from '../pages/colaborador/MiBienestar';
import Ayuda from '../pages/colaborador/Ayuda';
import Chatbot from '../pages/colaborador/Chatbot';

// Páginas admin_empresa
import DashboardAdmin from '../pages/admin/DashboardAdmin';
import ColaboradoresAdmin from '../pages/admin/ColaboradoresAdmin';
import CasosAdmin from '../pages/admin/CasosAdmin';
import InvitacionesAdmin from '../pages/admin/InvitacionesAdmin';
import DocumentosAdmin from '../pages/admin/DocumentosAdmin';

// Páginas super_admin
import DashboardSuper from '../pages/super/DashboardSuper';
import EmpresasSuper from '../pages/super/EmpresasSuper';
import CasosSuper from '../pages/super/CasosSuper';
import DocumentosSuper from '../pages/super/DocumentosSuper';

function Routing() {
    return (
        <Router>
            <Routes>

                {/* Rutas públicas */}
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/no-autorizado" element={<NoAutorizado />} />

                {/* Redirige la raíz al login */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* ── Colaborador ──────────────────────────────── */}
                <Route path="/inicio" element={
                    <ProtectedRoute roles={['colaborador']}>
                        <LayoutColaborador><InicioColaborador /></LayoutColaborador>
                    </ProtectedRoute>
                } />
                <Route path="/mi-bienestar" element={
                    <ProtectedRoute roles={['colaborador']}>
                        <LayoutColaborador><MiBienestar /></LayoutColaborador>
                    </ProtectedRoute>
                } />
                <Route path="/chatbot" element={
                    <ProtectedRoute roles={['colaborador', 'admin_empresa', 'super_admin']}>
                        <LayoutColaborador><Chatbot /></LayoutColaborador>
                    </ProtectedRoute>
                } />
                <Route path="/ayuda" element={
                    <ProtectedRoute roles={['colaborador']}>
                        <LayoutColaborador><Ayuda /></LayoutColaborador>
                    </ProtectedRoute>
                } />

                {/* ── Admin Empresa ─────────────────────────────── */}
                <Route path="/admin/dashboard" element={
                    <ProtectedRoute roles={['admin_empresa']}>
                        <LayoutAdmin><DashboardAdmin /></LayoutAdmin>
                    </ProtectedRoute>
                } />
                <Route path="/admin/colaboradores" element={
                    <ProtectedRoute roles={['admin_empresa']}>
                        <LayoutAdmin><ColaboradoresAdmin /></LayoutAdmin>
                    </ProtectedRoute>
                } />
                <Route path="/admin/casos" element={
                    <ProtectedRoute roles={['admin_empresa']}>
                        <LayoutAdmin><CasosAdmin /></LayoutAdmin>
                    </ProtectedRoute>
                } />
                <Route path="/admin/documentos" element={
                    <ProtectedRoute roles={['admin_empresa']}>
                        <LayoutAdmin><DocumentosAdmin /></LayoutAdmin>
                    </ProtectedRoute>
                } />
                <Route path="/admin/invitaciones" element={
                    <ProtectedRoute roles={['admin_empresa']}>
                        <LayoutAdmin><InvitacionesAdmin /></LayoutAdmin>
                    </ProtectedRoute>
                } />

                {/* ── Super Admin ───────────────────────────────── */}
                <Route path="/super/dashboard" element={
                    <ProtectedRoute roles={['super_admin']}>
                        <LayoutAdmin><DashboardSuper /></LayoutAdmin>
                    </ProtectedRoute>
                } />
                <Route path="/super/empresas" element={
                    <ProtectedRoute roles={['super_admin']}>
                        <LayoutAdmin><EmpresasSuper /></LayoutAdmin>
                    </ProtectedRoute>
                } />
                <Route path="/super/casos" element={
                    <ProtectedRoute roles={['super_admin']}>
                        <LayoutAdmin><CasosSuper /></LayoutAdmin>
                    </ProtectedRoute>
                } />
                <Route path="/super/documentos" element={
                    <ProtectedRoute roles={['super_admin']}>
                        <LayoutAdmin><DocumentosSuper /></LayoutAdmin>
                    </ProtectedRoute>
                } />

                {/* Cualquier ruta no encontrada redirige al login */}
                <Route path="*" element={<Navigate to="/login" replace />} />

            </Routes>
        </Router>
    );
}

export default Routing;
