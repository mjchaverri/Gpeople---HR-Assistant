import SidebarAdmin from '../components/layout/SidebarAdmin';

function LayoutAdmin({ children }) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <SidebarAdmin />
            <main style={{ marginLeft: 220, flex: 1, background: '#F8FAFC', minHeight: '100vh' }}>
                {children}
            </main>
        </div>
    );
}

export default LayoutAdmin;
