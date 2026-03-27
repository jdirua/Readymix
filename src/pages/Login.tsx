import React, { useState } from 'react';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail
} from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { adminIds } from '../utils/adminIds';
import { Mail, Lock } from 'lucide-react';
import Spinner from '../components/Spinner';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      if (cred.user.email && adminIds.includes(cred.user.email)) {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/client/dashboard', { replace: true });
      }
    } catch (err) {
      setError('Failed to log in. Please check your email and password.');
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user.email && adminIds.includes(result.user.email)) {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/client/dashboard', { replace: true });
      }
    } catch (error: any) {
      setError(`Google sign-in failed: ${error.message}`);
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address to reset your password.');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess('Password reset email sent. Please check your inbox.');
    } catch (error: any) {
      setError(`Failed to send password reset email: ${error.message}`);
    }
    setLoading(false);
  };
  
  if (loading && !isResettingPassword) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        {isResettingPassword ? (
          <div>
            <h2 className="text-3xl font-bold text-center text-primary mb-6">Reset Password</h2>
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4">{error}</p>}
            {success && <p className="bg-green-100 text-green-700 p-3 rounded-md mb-4">{success}</p>}
            <form onSubmit={handlePasswordReset}>
              <div className="mb-4 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark transition duration-300"
                disabled={loading}
              >
                Send Password Reset Email
              </button>
            </form>
            <div className="text-center mt-4">
              <a href="#" onClick={() => setIsResettingPassword(false)} className="text-sm text-primary hover:underline">
                Back to Login
              </a>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-3xl font-bold text-center text-primary mb-6">Login</h2>
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4">{error}</p>}
            <form onSubmit={handleLogin}>
              <div className="mb-4 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="mb-6 relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="text-right mb-4">
                <a href="#" onClick={() => setIsResettingPassword(true)} className="text-sm text-primary hover:underline">
                  Forgot Password?
                </a>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark transition duration-300"
                disabled={loading}
              >
                Login
              </button>
            </form>
            <div className="my-6 flex items-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="mx-4 text-gray-500">or</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
            <button
              onClick={handleGoogleSignIn}
              className="w-full bg-white border border-gray-300 text-gray-700 py-2 rounded-lg flex items-center justify-center hover:bg-gray-50 transition duration-300"
              disabled={loading}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
                <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.81 5.63 3.16 13.59l8.24 6.38C13.23 13.96 18.25 9.5 24 9.5z"></path>
                <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.42-4.55H24v8.51h12.8c-.57 3.24-2.31 5.98-4.96 7.92l7.73 6.02C43.51 39.86 46.98 32.73 46.98 24.55z"></path>
                <path fill="#FBBC05" d="M11.4 28.53c-.48-1.45-.74-2.99-.74-4.53s.26-3.08.74-4.53l-8.24-6.38C1.18 15.09 0 19.41 0 24c0 4.59 1.18 8.91 3.16 12.41l8.24-6.38z"></path>
                <path fill="#EA4335" d="M24 48c6.47 0 11.9-2.13 15.84-5.79l-7.73-6.02c-2.18 1.45-4.96 2.3-8.11 2.3-5.75 0-10.77-4.46-12.6-10.44l-8.24 6.38C6.81 42.37 14.62 48 24 48z"></path>
                <path fill="none" d="M0 0h48v48H0z"></path>
              </svg>
              Sign in with Google
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
