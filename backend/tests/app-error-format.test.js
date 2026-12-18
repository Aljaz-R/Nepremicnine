const request = require('supertest');
const app = require('../app');

describe('Oblika napake', () => {
  test('404 vrne polje error in id', async () => {
    const res = await request(app).get('/api/nepremicnine/xyz');
    expect(res.statusCode).toBe(404);
    expect(res.body).toEqual({ error: 'not_found', id: 'xyz' });
  });
});
