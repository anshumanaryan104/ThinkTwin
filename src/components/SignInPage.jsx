import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { showToast } from './Toast';

function SignInPage() {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isSignUp
        ? 'http://localhost:5000/api/auth/signup'
        : 'http://localhost:5000/api/auth/signin';

      const payload = isSignUp
        ? { email, password, name }
        : { email, password };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      // Save user data and token
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);

      // Show success toast
      showToast(isSignUp ? 'Account created successfully!' : 'Welcome back!', 'success');

      // Navigate to home
      setLoading(false);
      setTimeout(() => {
        navigate('/');
        window.location.reload();
      }, 500);
    } catch (err) {
      setError(err.message || 'Something went wrong');
      showToast(err.message || 'Something went wrong', 'error');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-4">
        {/* Logo/Title */}
        <div className="text-center mb-6 lg:mb-8">
          <h1 className="text-4xl lg:text-5xl font-semibold text-white mb-2">ThinkTwin</h1>
          <p className="text-gray-400 text-base lg:text-lg">Your personal AI companion</p>
        </div>

        {/* Sign In/Up Form */}
        <div className="bg-[#1e1e1e] rounded-2xl p-6 lg:p-8 border border-[#2d2d2d] shadow-xl">
          <h2 className="text-xl lg:text-2xl font-semibold text-gray-200 mb-4 lg:mb-6 text-center">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3 lg:space-y-4">
            {/* Name Field (only for sign up) */}
            {isSignUp && (
              <div>
                <label className="block text-gray-400 mb-2 text-sm">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-[#121212] text-gray-300 placeholder-gray-600 px-4 py-3 rounded-lg border border-[#2d2d2d] outline-none focus:border-orange-500 transition-colors"
                  required={isSignUp}
                />
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-gray-400 mb-2 text-sm">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-[#121212] text-gray-300 placeholder-gray-600 px-4 py-3 rounded-lg border border-[#2d2d2d] outline-none focus:border-orange-500 transition-colors"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-gray-400 mb-2 text-sm">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-[#121212] text-gray-300 placeholder-gray-600 px-4 py-3 rounded-lg border border-[#2d2d2d] outline-none focus:border-orange-500 transition-colors"
                required
                minLength={6}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-3">
                <p className="text-white text-sm">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-700 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors"
            >
              {loading ? 'Please wait...' : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>
          </form>

          {/* Toggle Sign In/Up */}
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
            >
              {isSignUp ? (
                <>
                  Already have an account? <span className="font-medium">Sign In</span>
                </>
              ) : (
                <>
                  Don't have an account? <span className="font-medium">Sign Up</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>By continuing, you agree to ThinkTwin's Terms of Service</p>
        </div>
      </div>
    </div>
  );
}

export default SignInPage;
