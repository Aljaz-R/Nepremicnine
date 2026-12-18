const request = require('supertest');
const app = require('../app');

describe('Razvrščanje', () => {
  test('price-asc vrne naraščajoče cene', async () => {
    const res = await request(app).get('/api/nepremicnine?sort=price-asc');
    const prices = res.body.map((x) => x.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('price-desc vrne padajoče cene', async () => {
    const res = await request(app).get('/api/nepremicnine?sort=price-desc');
    const prices = res.body.map((x) => x.price);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
