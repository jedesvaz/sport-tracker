// src/components/ActivityHistory.jsx
import { useMemo } from 'react';

function ActivityHistory({ records, onDelete }) {

    // useMemo evita recalcular el resumen en cada render
    // solo recalcula cuando cambia el arreglo records
    const resumen = useMemo(() => {
        return {
            totalTiempo: records.reduce((acc, r) => acc + r.tiempo, 0),
            totalCalorias: records.reduce((acc, r) => acc + r.calorias, 0),
        };
    }, [records]);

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

            {/* Resumen calculado con useMemo */}
            <div className="flex gap-4 mb-6">
                <div className="bg-gray-800 rounded-lg p-4 flex-1 text-center">
                    <p className="text-gray-400 text-sm">Total tiempo</p>
                    <p className="text-white text-2xl font-bold">{resumen.totalTiempo} min</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4 flex-1 text-center">
                    <p className="text-gray-400 text-sm">Total calorías</p>
                    <p className="text-white text-2xl font-bold">{resumen.totalCalorias} kcal</p>
                </div>
            </div>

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