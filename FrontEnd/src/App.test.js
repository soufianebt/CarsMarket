import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the car marketplace homepage', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /bienvenue au magasin des voitures/i })
  ).toBeInTheDocument();
});
