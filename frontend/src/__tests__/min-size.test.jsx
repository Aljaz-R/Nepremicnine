import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

describe('Filter po površini', () => {
  test('skrije oglase z manjšo površino', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Najmanj m²'), { target: { value: '200' } });
    expect(screen.getByText(/Najdeno 2 oglasov/)).toBeInTheDocument();
  });
});
