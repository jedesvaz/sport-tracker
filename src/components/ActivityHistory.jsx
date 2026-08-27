// src/components/ActivityHistory.jsx
function ActivityHistory({ records, onDelete }) {
    if (records.length === 0) {
        return (
            <div className="p-6">
                <h2 className="text-white text-2xl font-bold mb-4">Historial</h2>
                <p className="text-gray-400">No hay actividades registradas aún.</p>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h2 className="text-white text-2xl font-bold mb-4">Historial</h2>
            <div className="flex flex-col gap-3">
                {records.map((record, index) => (
                    <div
                        key={index}
                        className="bg-gray-800 rounded-lg p-4 flex justify-between items-start"
                    >
                        <div className="flex flex-col gap-1">
                            <span className="text-blue-400 font-bold">{record.actividad}</span>
                            <span className="text-gray-300 text-sm">⏱ {record.tiempo} minutos</span>
                            <span className="text-gray-300 text-sm">🔥 {record.calorias} calorías</span>
                            <span className="text-gray-300 text-sm">📅 {record.fecha}</span>
                            {record.notas && (
                                <span className="text-gray-400 text-sm">📝 {record.notas}</span>
                            )}
                        </div>
                        <button
                            onClick={() => onDelete(index)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm"
                        >
                            Eliminar
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ActivityHistory;