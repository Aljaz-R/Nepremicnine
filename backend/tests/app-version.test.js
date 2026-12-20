const request = require('supertest');
const app = require('../app');
const pkg = require('../package.json');

describe('GET /api/version', () => {
  test('vrne različico iz package.json', async () => {
    const res = await request(app).get('/api/version');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ service: 'backend', version: pkg.version });
  });
});
