import { render, screen } from '@testing-library/react';
import App from '../App';

describe('Cena na m²', () => {
  test('je prikazana na karticah oglasov', () => {
    render(<App />);
    expect(screen.getAllByTestId('price-per-m2').length).toBeGreaterThan(0);
  });
});
