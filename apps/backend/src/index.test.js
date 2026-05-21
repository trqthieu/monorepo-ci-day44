const request = require('supertest');
const app = require('./index');

describe('Backend API', () => {
  describe('GET /health', () => {
    test('should return 200 and health status', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('ok');
      expect(response.body.service).toBe('backend');
      expect(response.body.version).toBeDefined();
    });
  });

  describe('GET /api/users', () => {
    test('should return list of users', async () => {
      const response = await request(app).get('/api/users');
      expect(response.status).toBe(200);
      expect(response.body.users).toHaveLength(2);
      expect(response.body.users[0]).toHaveProperty('name');
    });
  });

  describe('POST /api/users', () => {
    test('should create new user', async () => {
      const newUser = { name: 'Charlie', email: 'charlie@example.com' };
      const response = await request(app)
        .post('/api/users')
        .send(newUser);
      expect(response.status).toBe(201);
      expect(response.body.name).toBe('Charlie');
    });

    test('should return 400 if name missing', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({ email: 'test@example.com' });
      expect(response.status).toBe(400);
      expect(response.body.error).toBeDefined();
    });
  });
});
