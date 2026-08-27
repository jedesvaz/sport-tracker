import { useState } from 'react';
import ActivityList from './components/ActivityList';
import ActivityForm from './components/ActivityForm';
import ActivityHistory from './components/ActivityHistory';

function App() {
    const [selectedActivity, setSelectedActivity] = useState(null);
    const [records, setRecords] = useState([]);

    const handleSelect = (activity) => {
        setSelectedActivity(activity);
    };

    const handleSubmit = (data) => {
        setRecords([...records, data]);
        setSelectedActivity(null);
    };

    const handleDelete = (index) => {
        setRecords(records.filter((_, i) => i !== index));
    };

    return (
        <div className="bg-gray-900 min-h-screen">
            <h1 className="text-white text-3xl font-bold p-6">🏋️ Sport Tracker</h1>

            {/* Muestra el formulario si hay actividad seleccionada, si no muestra la lista */}
            {selectedActivity ? (
                <ActivityForm
                    activity={selectedActivity}
                    onSubmit={handleSubmit}
                    onCancel={() => setSelectedActivity(null)}
                />
            ) : (
                <ActivityList onSelect={handleSelect} />
            )}

            {/* Historial siempre visible */}
            <ActivityHistory records={records} onDelete={handleDelete} />
        </div>
    );
}

export default App;