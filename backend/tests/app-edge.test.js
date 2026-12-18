const request = require('supertest');
const app = require('../app');

describe('Robni primeri', () => {
  test('neobstoječ oglas vrne 404', async () => {
    const res = await request(app).get('/api/nepremicnine/ne-obstaja');
    expect(res.statusCode).toBe(404);
  });

  test('neznan parameter se ignorira', async () => {
    const all = await request(app).get('/api/nepremicnine');
    const res = await request(app).get('/api/nepremicnine?foo=bar');
    expect(res.body.length).toBe(all.body.length);
  });
});
