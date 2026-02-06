import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';

const MockedLoginPage = () => (
  <BrowserRouter>
    <AuthProvider>
      <LoginPage />
    </AuthProvider>
  </BrowserRouter>
);

describe('LoginPage', () => {
  test('renders login form', () => {
    render(<MockedLoginPage />);
    expect(screen.getByText(/login/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
  });

  test('shows error for empty phone number', () => {
    render(<MockedLoginPage />);
    const loginButton = screen.getByRole('button', { name: /login/i });
    
    fireEvent.click(loginButton);
    
    // The form validation will prevent submission
    expect(screen.getByLabelText(/phone number/i)).toBeInvalid();
  });

  test('shows error for invalid phone format', () => {
    render(<MockedLoginPage />);
    const phoneInput = screen.getByLabelText(/phone number/i);
    const loginButton = screen.getByRole('button', { name: /login/i });
    
    fireEvent.change(phoneInput, { target: { value: '123456' } });
    fireEvent.click(loginButton);
    
    expect(screen.getByText(/phone number must start with \+254/i)).toBeInTheDocument();
  });

  test('accepts valid phone number format', () => {
    render(<MockedLoginPage />);
    const phoneInput = screen.getByLabelText(/phone number/i);
    
    fireEvent.change(phoneInput, { target: { value: '+254712345678' } });
    
    expect(phoneInput.value).toBe('+254712345678');
  });
});