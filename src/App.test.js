import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio identity and key sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /ketan devra/i })).toBeInTheDocument();
  expect(
    screen.getByText(/react native mobile application developer with 7\+ years/i)
  ).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /download resume/i }).length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: /^experience$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /^projects$/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /ketandevra3@gmail\.com/i })).toBeInTheDocument();
});
