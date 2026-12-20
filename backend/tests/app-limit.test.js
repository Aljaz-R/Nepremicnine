const request = require('supertest');
const app = require('../app');

describe('Parameter limit', () => {
  test('omeji število rezultatov', async () => {
    const res = await request(app).get('/api/nepremicnine?limit=2');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
  });

  test('neveljaven limit se ignorira', async () => {
    const all = await request(app).get('/api/nepremicnine');
    const res = await request(app).get('/api/nepremicnine?limit=abc');
    expect(res.body.length).toBe(all.body.length);
  });
});
