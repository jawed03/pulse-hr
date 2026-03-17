import React from 'react'
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react'
import authService from '../services/authService';

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: ""
    }));

    // Clear API error when user starts typing
    if (apiError) setApiError('');
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long.";
    }
    return newErrors;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const result = await authService.login(formData);

      if (result.success) {
        // Redirect to home or dashboard
        navigate('/');
      } else {
        setApiError(result.message);
      }
    } catch (error) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg px-6 py-10 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-semibold pb-3">Login</h2>
      <p className='text-m pb-6'>Enter your credentials to access account.</p>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Email */}
        <div>
          <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-1">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Email Address"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">
              {errors.email}
            </p>
          )}

        </div>

        {/* Password */}
        <div className="relative">
          <label htmlFor="password" className="text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Min. 8 characters"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none border-gray-300 focus:ring-blue-500"
            />
            {
              showPassword ?
                <EyeOff
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2 text-sm text-blue-600"
                /> :
                <Eye
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2 text-sm text-blue-600"
                />
            }
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm">
              {errors.password}
            </p>
          )}
        </div>

        {/* Forgot Password */}
        <div className="text-md">
          <NavLink to="#">
            <span className="text-blue-800">Forgot password?</span>
          </NavLink>
        </div>

        {/* Button */}
        <div className="flex justify-center py-3 pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className={`font-semibold transition shadow-md px-5 py-2 rounded-lg w-full ${isLoading
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600'
              } text-white`}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </div>

        {/* API Error Message */}
        {apiError && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm text-center">{apiError}</p>
          </div>
        )}
      </form>

      <div className="text-md">
        Don't have an account? <NavLink to="/registration"><span className="text-blue-800 underline">Register here</span></NavLink>
      </div>
    </div>
  )
}

export default Login