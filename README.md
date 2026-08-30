# 🏋️ Sport Tracker
 
Aplicación web para registrar actividades físicas personales. Permite llevar un historial de ejercicios con tiempo, calorías, fecha y notas. Diseñada con arquitectura reutilizable para después adaptarse a una máquina registradora.
 
---
 
## 🎯 Objetivo
 
Construir una aplicación Front End con React de forma progresiva, aplicando buenas prácticas de desarrollo y el marco de trabajo SCRUM.
 
---
 
## 🏃 Actividades disponibles
 
- Correr
- Trotar
- Lagartijas
- Sentadilla búlgara
- Calistenia
- Barras
- (Extensible — el usuario puede agregar más)
---
 
## 📋 Historias de Usuario
 
| ID | Historia | Prioridad |
|---|---|---|
| HU-01 | Como usuario, quiero ver una lista de actividades disponibles para seleccionar cuál realicé | Alta |
| HU-02 | Como usuario, quiero registrar una actividad con tiempo, calorías, fecha y notas | Alta |
| HU-03 | Como usuario, quiero ver el historial de mis actividades registradas | Alta |
| HU-04 | Como usuario, quiero agregar nuevas actividades a la lista disponible | Media |
| HU-05 | Como usuario, quiero eliminar un registro del historial | Media |
| HU-06 | Como usuario, quiero ver un resumen de mis actividades (total de tiempo y calorías) | Baja |
 
---
 
## 🗓️ Sprints
 
### Sprint 1 — Base del proyecto
- Crear repo en GitHub
- Configurar Vite + React + Tailwind
- Crear estructura de componentes
- HU-01: lista de actividades
### Sprint 2 — Registro
- HU-02: formulario de registro con React Hook Form + Zod
- HU-03: historial de actividades
### Sprint 3 — CRUD completo
- HU-04: agregar nueva actividad
- HU-05: eliminar registro
- Backend con Express + LowDB
### Sprint 4 — Estadísticas y despliegue
### Sprint 4 — Rutas protegidas y despliegue
- HU-06: resumen de actividades
- HU-07: protección de rutas con React Router *(nuevo requerimiento agregado al scope)*
- Despliegue en Vercel
---
 
## 🤝 Acuerdos de trabajo
 
- Trabajo individual
- Una rama por Sprint: `sprint-1`, `sprint-2`, etc.
- Commits en inglés y descriptivos
- `main` solo recibe merges cuando el sprint está completo
- Revisión al final de cada sprint antes de mergear a `main`
---
 
## 🚀 Tecnologías
 
### Frontend
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
### Backend
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [LowDB](https://github.com/typicode/lowdb)
---
 
## ⚙️ Instalación
 
```bash
git clone https://github.com/jedesvaz/sport-tracker.git
cd sport-tracker
npm install
npm run dev
```
 
---

## 🌐 Demo en producción

[https://sport-tracker-psi.vercel.app/](https://sport-tracker-psi.vercel.app/)

> Nota: el historial requiere que el servidor Express esté corriendo localmente en `http://localhost:3000`.

---
 
## 👤 Autor
 
- GitHub: [@jedesvaz](https://github.com/jedesvaz)