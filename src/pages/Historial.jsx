// src/pages/Historial.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ActivityHistory from '../components/ActivityHistory';

function Historial() {
    const [records, setRecords] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:3000/api/activities')
            .then(res => {
                if (!res.ok) throw new Error('Error al cargar actividades');
                return res.json();
            })
            .then(data => {
                setRecords(data);
                setLoading(false);
            })
            .catch(err => {
                setError('No se pudieron cargar las actividades. Verifica que el servidor esté corriendo.');
                setLoading(false);
            });
    }, []);

    const handleDelete = async (index) => {
        const activity = records[index];
        try {
            const res = await fetch(`http://localhost:3000/api/activities/${activity.id}`, {
                method: 'DELETE',
            });
            if (!res.ok) throw new Error('Error al eliminar');
            setRecords(records.filter((_, i) => i !== index));
        } catch (err) {
            setError('No se pudo eliminar la actividad.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('pin');
        localStorage.removeItem('loginTime');
        navigate('/login');
    };

    if (loading) return <p className="text-white p-6">Cargando actividades...</p>;

    return (
        <div>
            {error && (
                <div className="mx-6 mt-4 p-3 bg-red-900 border border-red-600 rounded-lg">
                    <p className="text-red-300 text-sm">{error}</p>
                </div>
            )}
            <div className="flex justify-end px-6 pt-4">
                <button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                >
                    Cerrar sesión
                </button>
            </div>
            <ActivityHistory records={records} onDelete={handleDelete} />
            <button
                onClick={() => navigate('/')}
                className="ml-6 mt-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
            >
                Volver al inicio
            </button>
        </div>
    );
}

export default Historial;