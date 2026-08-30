// src/pages/Registro.jsx
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ActivityForm from '../components/ActivityForm';

function Registro() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const handleSubmit = async (data) => {
        try {
            const res = await fetch('http://localhost:3000/api/activities', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                throw new Error('Error al guardar la actividad');
            }

            navigate('/historial');
        } catch (err) {
            setError('No se pudo guardar la actividad. Verifica que el servidor esté corriendo.');
        }
    };

    return (
        <div>
            {/* Muestra el error si existe */}
            {error && (
                <div className="mx-6 mt-4 p-3 bg-red-900 border border-red-600 rounded-lg">
                    <p className="text-red-300 text-sm">{error}</p>
                </div>
            )}
            <ActivityForm
                activity={state?.activity}
                onSubmit={handleSubmit}
                onCancel={() => navigate('/')}
            />
        </div>
    );
}

export default Registro;