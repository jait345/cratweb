import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { httpLogger } from './middleware/logger';
import { errorHandler, notFoundHandler } from './middleware/error';
import pageRoutes from './routes/page.routes';

const app = express();
const port = process.env.PORT || 3001;

// Configuración de seguridad básica
app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// Logging de peticiones HTTP
app.use(httpLogger);

// Limitador de peticiones para prevenir ataques DoS básicos
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // Limita cada IP a 100 peticiones por ventana
  message: 'Demasiadas peticiones desde esta IP, por favor intenta de nuevo en 15 minutos.'
});
app.use('/api/', limiter);

app.use(express.json());

// Rutas de la API
app.use('/api/pages', pageRoutes);

// Endpoint de salud del sistema
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '0.1.0',
    uptime: process.uptime()
  });
});

// Manejo de errores y 404
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`🚀 API running on http://localhost:${port}`);
});

