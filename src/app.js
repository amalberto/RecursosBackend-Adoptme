import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import swaggerUiExpress from 'swagger-ui-express';

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';
import mocksRouter from './routes/mocks.router.js';
import swaggerSpecs from './config/swagger.js';

const app = express();
const PORT = process.env.PORT||8080;
const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/adoptme';
const connection = mongoose.connect(mongoUrl)
    .then(() => console.log('✔ Conexión a MongoDB exitosa'))
    .catch((err) => console.error('✘ Error conectando a MongoDB:', err.message));

app.use(express.json());
app.use(cookieParser());

app.use('/api/docs', swaggerUiExpress.serve, swaggerUiExpress.setup(swaggerSpecs));

app.use('/api/users',usersRouter);
app.use('/api/pets',petsRouter);
app.use('/api/adoptions',adoptionsRouter);
app.use('/api/sessions',sessionsRouter);
app.use('/api/mocks', mocksRouter);

export const server = app.listen(PORT,()=>console.log(`Listening on ${PORT}`))
