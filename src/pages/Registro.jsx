// src/pages/Registro.jsx
import { useLocation, useNavigate } from 'react-router-dom';
import ActivityForm from '../components/ActivityForm';

function Registro() {
    const { state } = useLocation();
    const navigate = useNavigate();

    const handleSubmit = async (data) => {
        await fetch('http://localhost:3000/api/activities', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        navigate('/historial');
    };

    return (
        <div>
            <ActivityForm
                activity={state?.activity}
                onSubmit={handleSubmit}
                onCancel={() => navigate('/')}
            />
        </div>
    );
}

export default Registro;