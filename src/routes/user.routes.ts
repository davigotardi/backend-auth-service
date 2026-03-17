import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middlewares/auth.middleware';
import { userService } from '../services/user.service';

const router = Router();

router.get('/me', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const user = await userService.getUserById(req.user.id);
        res.json(user);
    } catch (error) {
        next(error);
    }
});

export default router;
