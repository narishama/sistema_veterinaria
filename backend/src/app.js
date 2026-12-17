import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js'
import errorMiddleware from "./middlewares/errorMiddleware.js"
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./config/swagger.js"

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}))

app.use(express.json())

app.get('/', (req, res) => {
    res.json({
        mensaje: "API REST de SmartVet funcionando correctamente por Jhonatan Guacapiña"
    })
})

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
)

app.use("/api/auth", authRoutes)

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    })
})

app.use(errorMiddleware)

export default app;