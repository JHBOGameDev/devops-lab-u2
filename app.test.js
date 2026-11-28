const request = require('supertest');
const app = require('./app');

describe('API basica', () => {
  test('GET / responde 200 con el saludo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hola DevOps');
  });

  test('GET /health responde estado ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('ruta inexistente responde 404', async () => {
    const res = await request(app).get('/no-existe');
    expect(res.statusCode).toBe(404);
  });
});
