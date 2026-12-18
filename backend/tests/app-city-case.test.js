const request = require('supertest');
const app = require('../app');

describe('Filter po mestu', () => {
  test('ne razlikuje velikih in malih črk', async () => {
    const res = await request(app).get('/api/nepremicnine?city=ljubljana');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every((x) => x.city === 'Ljubljana')).toBe(true);
  });
});
