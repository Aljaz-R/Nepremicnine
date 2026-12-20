const request = require('supertest');
const app = require('../app');

describe('Neveljavna cena v filtru', () => {
  test('minPrice=abc ne vrne praznega seznama', async () => {
    const all = await request(app).get('/api/nepremicnine');
    const res = await request(app).get('/api/nepremicnine?minPrice=abc');
    expect(res.body.length).toBe(all.body.length);
  });
});
