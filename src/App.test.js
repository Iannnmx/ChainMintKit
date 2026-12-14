// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainMintKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainMintKit/i);
    expect(titleElement).toBeInTheDocument();
});
