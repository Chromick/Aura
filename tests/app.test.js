const request = require('supertest');
const app = require('../src/app');

// Mocks to avoid modifying real databases during test execution
jest.mock('@prisma/client', () => {
  const mPrismaClient = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };
  return { PrismaClient: jest.fn(() => mPrismaClient) };
});
jest.mock('mongoose', () => {
  const mMongoose = {
    connect: jest.fn(),
    Schema: jest.fn(),
    model: jest.fn(() => ({
      find: jest.fn().mockResolvedValue([]),
      create: jest.fn().mockResolvedValue({ _id: '123', model: 'Test Car' }),
    })),
  };
  return mMongoose;
});

describe('Aura API Integration Tests', () => {
  it('GET /health - should return status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual('ok');
  });

  describe('Auth Routes', () => {
    it('POST /auth/login - should fail without credentials', async () => {
      const res = await request(app).post('/auth/login').send({});
      // Depending on validation, might be 400 or 404
      expect(res.statusCode).toBeGreaterThanOrEqual(400); 
    });
  });

  describe('Protected Routes (Cars)', () => {
    it('GET /cars - should fail without token', async () => {
      const res = await request(app).get('/cars');
      expect(res.statusCode).toEqual(403);
      expect(res.body.error).toEqual('Nenhum token fornecido');
    });
  });
});
