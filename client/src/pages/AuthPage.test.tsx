
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AuthPage from './AuthPage';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    login: jest.fn(),
    register: jest.fn(),
  }),
}));

jest.mock('../lib/api', () => ({
  getErrorMessage: jest.fn(() => 'Something went wrong'),
}));

describe('AuthPage', () => {
  test('renders accessible sign-in fields', () => {
    render(
      <MemoryRouter>
        <AuthPage mode="login" />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Welcome back.' })
    ).toBeInTheDocument();

    expect(screen.getByLabelText('Email address')).toBeRequired();
    expect(screen.getByLabelText('Password')).toBeRequired();
  });
});
