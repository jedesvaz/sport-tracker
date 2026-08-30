import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ActivityHistory from '../components/ActivityHistory';

function Historial() {
    const [records, setRecords] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:3000/api/activities')
            .then(res => res.json())
            .then(data => setRecords(data));
    }, []);

    const handleDelete = async (index) => {
        const activity = records[index];
        await fetch(`http://localhost:3000/api/activities/${activity.id}`, {
            method: 'DELETE',
        });
        setRecords(records.filter((_, i) => i !== index));
    };

    const handleLogout = () => {
        localStorage.removeItem('pin');
        localStorage.removeItem('loginTime');
        navigate('/login');
    };

    return (
        <div>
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