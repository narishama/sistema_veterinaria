
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import errorMiddleware from './middlewares/errorMiddleware.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import swaggerJson from './docs/swagger.json' with { type: 'json' };

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: "API REST de SmartVet funcionando correctamente por Jhonatan Guacapiña"
    });
});

// Documentación Swagger JSDoc + YAML
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// Documentación Swagger mediante JSON
app.use(
    "/api-docs-json",
    swaggerUi.serve,
    swaggerUi.setup(swaggerJson)
);

app.use("/api/auth", authRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorMiddleware);

export default app;
