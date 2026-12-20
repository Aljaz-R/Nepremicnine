import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

describe('Iskanje', () => {
  test('ignorira presledke na začetku in koncu', () => {
    localStorage.clear();
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText('naslov, opis ...'), { target: { value: '  penthouse  ' } });
    expect(screen.getByText(/Najdeno 1 oglasov/)).toBeInTheDocument();
  });
});
