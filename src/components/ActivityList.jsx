// src/components/ActivityList.jsx
import { useState, useCallback } from 'react';

const INITIAL_ACTIVITIES = [
    'Correr 🏃‍♀️‍➡️',
    'Trotar 🏃‍♂️',
    'Lagartijas 🤸‍♀️',
    'Sentadilla búlgara 💪',
    'Calistenia 🤸‍♂️',
    'Barras 🎯',
];

function ActivityList({ onSelect }) {
    const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
    const [newActivity, setNewActivity] = useState('');

    // useCallback evita recrear esta función en cada render
    const handleAdd = useCallback(() => {
        if (newActivity.trim() !== '') {
            setActivities(prev => [...prev, newActivity]);
            setNewActivity('');
        }
    }, [newActivity]);

    return (
        <div className="flex flex-col gap-4 p-6">
            <h2 className="text-white text-2xl font-bold">Selecciona una actividad</h2>
            <div className="flex flex-wrap gap-2">
                {activities.map((activity, index) => (
                    <button
                        key={index}
                        onClick={() => onSelect(activity)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                        {activity}
                    </button>
                ))}
            </div>
            <div className="flex gap-2 mt-4">
                <input
                    type="text"
                    value={newActivity}
                    onChange={(e) => setNewActivity(e.target.value)}
                    placeholder="Nueva actividad..."
                    className="flex-1 p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none"
                />
                <button
                    onClick={handleAdd}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                    Agregar
                </button>
            </div>
        </div>
    );
}

export default ActivityList;