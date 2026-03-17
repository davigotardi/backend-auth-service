import request from 'supertest';
import app from '../src/app';
import prisma from '../src/config/prisma';

beforeAll(async () => {
    // Clear the users table before tests
    await prisma.user.deleteMany();
});

afterAll(async () => {
    await prisma.$disconnect();
});

describe('Authentication Flow', () => {
    const testUser = {
        email: 'test@example.com',
        password: 'password123',
    };

    let token = '';

    it('should register a new user', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send(testUser);

        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.email).toBe(testUser.email);
        expect(res.body).not.toHaveProperty('password');
    });

    it('should format validation error for invalid registration', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({ email: 'invalid-email', password: '123' });

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty('error', 'Validation Error');
    });

    it('should login the user and return a JWT', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send(testUser);

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('token');
        expect(res.body.user.email).toBe(testUser.email);
        token = res.body.token;
    });

    it('should access protected /me route with valid token', async () => {
        const res = await request(app)
            .get('/api/users/me')
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.email).toBe(testUser.email);
    });

    it('should deny access to /me without token', async () => {
        const res = await request(app)
            .get('/api/users/me');

        expect(res.status).toBe(401);
        expect(res.body).toHaveProperty('error', 'Unauthorized');
    });
});
