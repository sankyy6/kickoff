import { render, screen } from '@testing-library/react';
import App from './App';

test('renders turf details heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Turf Details/i);
  expect(headingElement).toBeInTheDocument();
});
