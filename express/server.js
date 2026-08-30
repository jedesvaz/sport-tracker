import express from 'express';
import cors from 'cors';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

const app = express();
const port = 3000;

// Middlewares
app.use(cors()); // permite comunicación con el frontend
app.use(express.json());

// Configurar LowDB
const adapter = new JSONFile('db.json');
const db = new Low(adapter, { activities: [] });

await db.read();
db.data ||= { activities: [] };

// GET — obtener todas las actividades registradas
app.get('/api/activities', async (req, res) => {
    await db.read();
    res.json(db.data.activities);
});

// POST — guardar una nueva actividad
app.post('/api/activities', async (req, res) => {
    const { actividad, tiempo, calorias, fecha, notas } = req.body;

    if (!actividad || !tiempo || !calorias || !fecha) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const newActivity = {
        id: Date.now(),
        actividad,
        tiempo,
        calorias,
        fecha,
        notas: notas || '',
    };

    db.data.activities.push(newActivity);
    await db.write();

    res.status(201).json({ message: 'Actividad guardada', activity: newActivity });
});

// DELETE — eliminar una actividad por id
app.delete('/api/activities/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    db.data.activities = db.data.activities.filter(a => a.id !== id);
    await db.write();
    res.json({ message: 'Actividad eliminada' });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});