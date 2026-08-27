// src/components/ActivityForm.jsx
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// Esquema de validación
const activitySchema = z.object({
    tiempo: z.number().min(1, 'El tiempo debe ser mayor a 0'),
    calorias: z.number().min(1, 'Las calorías deben ser mayor a 0'),
    fecha: z.string().min(1, 'La fecha es obligatoria'),
    notas: z.string().optional(),
});

function ActivityForm({ activity, onSubmit, onCancel }) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(activitySchema),
    });

    const handleFormSubmit = (data) => {
        onSubmit({ ...data, actividad: activity });
        reset();
    };

    return (
        <div className="flex flex-col gap-4 p-6">
            <h2 className="text-white text-2xl font-bold">
                Registrar: {activity}
            </h2>

            <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
                {/* Tiempo */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-300 text-sm">Tiempo (minutos)</label>
                    <input
                        type="number"
                        {...register('tiempo', { valueAsNumber: true })}
                        className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none"
                        placeholder="Ej. 30"
                    />
                    {errors.tiempo && <span className="text-red-400 text-sm">{errors.tiempo.message}</span>}
                </div>

                {/* Calorías */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-300 text-sm">Calorías quemadas</label>
                    <input
                        type="number"
                        {...register('calorias', { valueAsNumber: true })}
                        className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none"
                        placeholder="Ej. 200"
                    />
                    {errors.calorias && <span className="text-red-400 text-sm">{errors.calorias.message}</span>}
                </div>

                {/* Fecha */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-300 text-sm">Fecha</label>
                    <input
                        type="date"
                        {...register('fecha')}
                        className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none"
                    />
                    {errors.fecha && <span className="text-red-400 text-sm">{errors.fecha.message}</span>}
                </div>

                {/* Notas */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-300 text-sm">Notas (opcional)</label>
                    <textarea
                        {...register('notas')}
                        className="p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none"
                        placeholder="Agrega notas sobre tu actividad..."
                        rows={3}
                    />
                </div>

                {/* Botones */}
                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                    >
                        Guardar
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg"
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ActivityForm;