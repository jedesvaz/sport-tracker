import { useState, useEffect } from "react";
import ActivityList from "./components/ActivityList";
import ActivityForm from "./components/ActivityForm";
import ActivityHistory from "./components/ActivityHistory";

function App() {
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [records, setRecords] = useState([]);

  const handleSelect = (activity) => {
    setSelectedActivity(activity);
  };

  const handleSubmit = async (data) => {
    // Guarda en el backend y obtiene la actividad con id
    const res = await fetch("http://localhost:3000/api/activities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const { activity } = await res.json();

    // Guarda en el estado local con el id del backend
    setRecords([...records, activity]);
    setSelectedActivity(null);
  };

  const handleDelete = async (index) => {
    const activity = records[index];
    await fetch(`http://localhost:3000/api/activities/${activity.id}`, {
      method: "DELETE",
    });
    setRecords(records.filter((_, i) => i !== index));
  };
  useEffect(() => {
    fetch("http://localhost:3000/api/activities")
      .then((res) => res.json())
      .then((data) => setRecords(data));
  }, []);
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
