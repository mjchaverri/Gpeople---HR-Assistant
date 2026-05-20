import SidebarColaborador from '../components/layout/SidebarColaborador';

function LayoutColaborador({ children }) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <SidebarColaborador />
            <main style={{ marginLeft: 220, flex: 1, background: '#F8FAFC', minHeight: '100vh', padding: 32 }}>
                {children}
            </main>
        </div>
    );
}

export default LayoutColaborador;
