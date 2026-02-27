import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/database';
import authRoutes from './routes/authRoutes';
import taskRoutes from './routes/taskRoutes'; // ← NUEVO

// Configuración
dotenv.config();

// Conectar a base de datos
connectDB();

// Inicializar Express
const app: Express = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de prueba
app.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: '🚀 Task Manager API', 
    status: 'Running',
    version: '1.0.0' 
  });
});

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes); // ← NUEVO

// Puerto
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});
