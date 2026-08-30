import express from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

const app = express();
const port = 3000;
const JWT_SECRET = 'sport-tracker-secret-key';

// Middlewares
app.use(cors());
app.use(express.json());

// Configurar LowDB
const adapter = new JSONFile('db.json');
const db = new Low(adapter, { activities: [] });

await db.read();
db.data ||= { activities: [] };

// Usuario registrado en el backend
const users = [
    {
        username: 'chuy',
        password: await bcrypt.hash('1234', 10),
    }
];

// Middleware para verificar token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'Token requerido' });
    }
    try {
        jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Token inválido o expirado' });
    }
};

// Endpoint de login
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);
    if (!user) {
        return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
        return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    }

    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
});

// GET — obtener todas las actividades (protegido)
app.get('/api/activities', verifyToken, async (req, res) => {
    await db.read();
    res.json(db.data.activities);
});

// POST — guardar una nueva actividad (protegido)
app.post('/api/activities', verifyToken, async (req, res) => {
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

// DELETE — eliminar una actividad (protegido)
app.delete('/api/activities/:id', verifyToken, async (req, res) => {
    const id = parseInt(req.params.id);
    db.data.activities = db.data.activities.filter(a => a.id !== id);
    await db.write();
    res.json({ message: 'Actividad eliminada' });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});