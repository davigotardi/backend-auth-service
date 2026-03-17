import { Request, Response, NextFunction } from 'express';
import { authService, registerSchema, loginSchema } from '../services/auth.service';

export class AuthController {
    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const data = registerSchema.parse(req.body);
            const user = await authService.register(data);
            res.status(201).json(user);
        } catch (error: any) {
            if (error.message === 'User already exists') {
                res.status(400).json({ error: error.message });
            } else {
                next(error);
            }
        }
    }

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const data = loginSchema.parse(req.body);
            const result = await authService.login(data);
            res.status(200).json(result);
        } catch (error: any) {
            if (error.message === 'Invalid credentials') {
                res.status(401).json({ error: error.message });
            } else {
                next(error);
            }
        }
    }
}

export const authController = new AuthController();
