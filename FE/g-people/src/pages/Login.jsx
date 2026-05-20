import LoginPanelIzquierdo from '../components/auth/LoginPanelIzquierdo';
import LoginForm from '../components/auth/LoginForm';

function Login() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <LoginPanelIzquierdo />
            <LoginForm />
        </div>
    );
}

export default Login;
