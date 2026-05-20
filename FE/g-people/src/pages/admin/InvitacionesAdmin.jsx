import { useState } from 'react';
import GeneradorLink from '../../components/admin/invitaciones/GeneradorLink';
import FormInvitarEmails from '../../components/admin/invitaciones/FormInvitarEmails';
import TablaInvitaciones from '../../components/admin/invitaciones/TablaInvitaciones';

function InvitacionesAdmin() {
    const [recarga, setRecarga] = useState(0);

    const handleNuevaInvitacion = () => setRecarga(r => r + 1);

    return (
        <div style={{ padding: 32 }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Invitaciones
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Invitá colaboradores por correo o generá un enlace compartible.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
                <GeneradorLink onGenerado={handleNuevaInvitacion} />
                <FormInvitarEmails onEnviado={handleNuevaInvitacion} />
            </div>

            <TablaInvitaciones recarga={recarga} />
        </div>
    );
}

export default InvitacionesAdmin;
