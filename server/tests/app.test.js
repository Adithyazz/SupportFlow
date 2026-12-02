const request = require('supertest');
const app = require('../src/app');

describe('API basics', () => {
  test('returns API health status', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  test('returns a JSON 404 for unknown routes', async () => {
    const response = await request(app).get('/api/not-a-route');
    expect(response.status).toBe(404);
    expect(response.body.message).toBe('Route not found.');
  });
});
