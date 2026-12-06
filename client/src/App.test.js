import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App';

jest.mock('@yudiel/react-qr-scanner', () => ({ Scanner: () => null }));

test('renders the inventory login page', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { name: 'MS Touche Inventory Service' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
});
