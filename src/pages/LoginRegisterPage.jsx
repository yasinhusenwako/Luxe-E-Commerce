import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginRegisterPage = () => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect path helper
  const from = location.state?.from?.pathname || '/';

  // Login Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register Form States
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await login(loginEmail, loginPassword);
    if (res.success) {
      navigate(from, { replace: true });
    } else {
      setLoginError(res.message);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegError('');
    const res = await register(regName, regEmail, regPassword);
    if (res.success) {
      setRegSuccess(true);
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 1500);
    } else {
      setRegError(res.message);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center py-20 px-margin bg-surface-container-low/20 w-full">
      <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-xl overflow-hidden p-6 md:p-8 space-y-6">
        
        {/* Toggle Tabs */}
        <div className="flex gap-4 border-b border-outline-variant/30 pb-3">
          <button
            onClick={() => {
              setActiveTab('login');
              setLoginError('');
              setRegError('');
            }}
            className={`flex-1 pb-3 text-sm font-bold uppercase tracking-wider transition-all text-center relative ${
              activeTab === 'login' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Login
            {activeTab === 'login' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></span>
            )}
          </button>
          
          <button
            onClick={() => {
              setActiveTab('register');
              setLoginError('');
              setRegError('');
            }}
            className={`flex-1 pb-3 text-sm font-bold uppercase tracking-wider transition-all text-center relative ${
              activeTab === 'register' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Register
            {activeTab === 'register' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></span>
            )}
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <h2 className="text-xl font-bold text-on-surface mb-2">Welcome Back</h2>
            
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-rose-800 text-xs font-semibold px-4 py-2.5 rounded-lg">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-on-primary hover:bg-primary-container py-3 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all shadow-sm active:scale-95"
            >
              Sign In
            </button>

            {/* Test Credentials Helper */}
            <div className="bg-surface-container-low/50 border border-outline-variant/20 rounded-lg p-4 mt-6 text-xs text-on-surface-variant space-y-1 font-medium">
              <p className="font-bold text-on-surface uppercase tracking-wider text-[10px]">Testing Credentials</p>
              <div className="flex justify-between border-b border-outline-variant/10 pb-1 pt-1">
                <span>Admin: <strong className="text-on-surface">admin@luxe.com</strong></span>
                <span>Pass: <strong className="text-on-surface">admin123</strong></span>
              </div>
              <div className="flex justify-between pt-1">
                <span>Customer: <strong className="text-on-surface">user@luxe.com</strong></span>
                <span>Pass: <strong className="text-on-surface">password123</strong></span>
              </div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <h2 className="text-xl font-bold text-on-surface mb-2">Create Account</h2>

            {regError && (
              <div className="bg-red-50 border border-red-200 text-rose-800 text-xs font-semibold px-4 py-2.5 rounded-lg">
                {regError}
              </div>
            )}

            {regSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-2.5 rounded-lg">
                Account registered successfully! Redirecting...
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="jane@example.com"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Password</label>
              <input
                type="password"
                required
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-on-primary hover:bg-primary-container py-3 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all shadow-sm active:scale-95"
            >
              Sign Up
            </button>
          </form>
        )}

      </div>
    </main>
  );
};

export default LoginRegisterPage;
export { LoginRegisterPage };
