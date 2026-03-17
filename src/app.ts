import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { z } from 'zod';

const app: Express = express();

app.use(cors());
app.use(express.json());

import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';

// Routes will be registered here
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global Error Handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error('[Error]:', err.message);

    if (err instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation Error', details: err.issues });
        return;
    }

    res.status(500).json({ error: 'Internal Server Error' });
});

export default app;
