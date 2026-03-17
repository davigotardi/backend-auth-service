import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { userRepository } from '../repositories/user.repository';

export const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export class AuthService {
    async register(data: z.infer<typeof registerSchema>) {
        const existingUser = await userRepository.findByEmail(data.email);
        if (existingUser) {
            throw new Error('User already exists');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await userRepository.create({
            email: data.email,
            password: hashedPassword,
        });

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    async login(data: z.infer<typeof loginSchema>) {
        const user = await userRepository.findByEmail(data.email);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(data.password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        const secret = process.env.JWT_SECRET || 'secret';
        const token = jwt.sign({ id: user.id }, secret, { expiresIn: '1d' });

        return { token, user: { id: user.id, email: user.email } };
    }
}

export const authService = new AuthService();
