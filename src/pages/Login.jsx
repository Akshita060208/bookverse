import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="page-container flex items-center justify-center py-20">
      <div className="w-full max-w-md">
        <div className="bg-[#FFFFFF] border border-[#DCD9D1] p-8 shadow-sm" data-testid="login-form-container">
          <h1 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#1A1A1A] mb-2" data-testid="login-title">
            Welcome Back
          </h1>
          <p className="font-sans text-base text-[#4A4D4A] mb-8">
            Log in to access your library
          </p>

          {error && (
            <div className="bg-[#FEE2E2] border border-[#FCA5A5] text-[#DC2626] px-4 py-3 mb-6 font-sans text-sm" data-testid="login-error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="auth-label" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="auth-input"
                required
                data-testid="login-email-input"
              />
            </div>

            <div className="mb-6">
              <label className="auth-label" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
                required
                data-testid="login-password-input"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="login-submit-button"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-sans text-sm text-[#737573]">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-medium underline underline-offset-4 decoration-[#DCD9D1] hover:decoration-[#1A1A1A] transition-colors text-[#1A1A1A]"
                data-testid="login-register-link"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;