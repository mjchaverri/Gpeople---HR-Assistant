import { Navigate } from 'react-router-dom';
import { getUsuarioLocal, estaAutenticado } from '../services/authService';

// roles: array de roles permitidos. Si está vacío solo verifica que esté autenticado.
function ProtectedRoute({ children, roles = [] }) {
    if (!estaAutenticado()) {
        return <Navigate to="/login" replace />;
    }

    if (roles.length > 0) {
        const usuario = getUsuarioLocal();
        if (!usuario || !roles.includes(usuario.rol)) {
            return <Navigate to="/no-autorizado" replace />;
        }
    }

    return children;
}

export default ProtectedRoute;
