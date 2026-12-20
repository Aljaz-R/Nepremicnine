import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

describe('Števec priljubljenih', () => {
  test('se poveča ob kliku na srce', () => {
    localStorage.clear();
    render(<App />);
    expect(screen.getByTestId('fav-count')).toHaveTextContent('♥ 0');
    fireEvent.click(screen.getAllByTitle('Priljubljeno')[0]);
    expect(screen.getByTestId('fav-count')).toHaveTextContent('♥ 1');
  });
});
