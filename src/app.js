const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

// Inicialização do App
const app = express();

// Middlewares de Segurança
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate Limiting Básico (OWASP)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // limite de 100 requests por IP
});
app.use(limiter);

// Rotas
const authRoutes = require('./routes/auth');
const carRoutes = require('./routes/cars');
const motorcycleRoutes = require('./routes/motorcycles');
const clothingBrandRoutes = require('./routes/clothingBrands');
const userRoutes = require('./routes/users');

app.use('/auth', authRoutes);
app.use('/cars', carRoutes);
app.use('/motorcycles', motorcycleRoutes);
app.use('/clothing-brands', clothingBrandRoutes);
app.use('/users', userRoutes);

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = app;
