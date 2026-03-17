import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import authService from "../services/authService";

const SignUp = ({ nextStep, handleSetEmail }) => {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+44",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    setValues((prev) => ({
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
    let newErrors = {};

    if (!values.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }
    if (!values.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }
    if (!values.email) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!values.countryCode) {
      newErrors.countryCode = "Country code is required.";
    }
    if (!values.mobileNumber) {
      newErrors.mobileNumber = "Mobile number is required.";
    } else if (!/^[0-9]{10}$/.test(values.mobileNumber)) {
      newErrors.mobileNumber = "Enter valid 10 digit number.";
    }
    if (!values.password) {
      newErrors.password = "Password is required.";
    } else if (values.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long.";
    }
    if (!values.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required.";
    } else if (values.password !== values.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    return newErrors;
  }

  const handleNext = async (e) => {
    e.preventDefault();
    setApiError('');

    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);

      // Pass email to parent component for later use
      handleSetEmail(values.email);
      try {
        // Data is now properly formatted in authService.register()
        const result = await authService.register(values);

        if (result.success && result.data?.
          responseStatus === "FAILED") {
          setApiError("Already registered with this email. Please login or use a different email.");
          return;
        }

        if (result.success) {
          // Store user data temporarily for next steps
          localStorage.setItem('pendingUser', JSON.stringify({
            ...values,
            userId: result.data?.user?.id || result.data?.id
          }));

          console.log(result);

          nextStep();
        } else {
          setApiError(result.message);
        }
      } catch (error) {
        console.error('Signup error:', error);
        setApiError('Network error. Please check your connection and try again.');
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="w-full max-w-lg px-6 py-10 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-semibold pb-3">Create Account</h2>
      <p className="text-gray-700 text-m pb-6">Fill the details below to create your account.</p>

      <form onSubmit={handleNext} className="space-y-5">
        {/* Name */}
        <div className="grid md:grid-cols-2 gap-4">

          {/* First Name */}
          <div>
            <label htmlFor="firstName" className="text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder="First Name"
              autoComplete="given-name"
              value={values.firstName}
              onChange={handleChange}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">
                {errors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className="text-sm font-medium text-gray-700 mb-1">
              Last Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Last Name"
              autoComplete="family-name"
              value={values.lastName}
              onChange={handleChange}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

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
            value={values.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">
              {errors.email}
            </p>
          )}

        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="mobileNumber" className="text-sm font-medium text-gray-700 mb-1">
            Mobile Number <span className="text-red-600">*</span>
          </label>

          <div className="flex">
            <select
              name="countryCode"
              value={values.countryCode}
              onChange={handleChange}
              className="px-1 py-2 border border-gray-300 rounded-l-lg bg-gray-50 focus:ring-2 focus:outline-none focus:ring-blue-500 outline-none cursor-pointer">
              <option value="+91">IN +91 (India)</option>
              <option value="+1">US +1 (USA)</option>
              <option value="+44">GB +44 (UK)</option>
              <option value="+971">AE +971 (UAE)</option>
            </select>

            <input
              type="tel"
              name="mobileNumber"
              id="mobileNumber"
              placeholder="Mobile Number"
              autoComplete="tel"
              value={values.mobileNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border-t border-b border-r rounded-r-lg border-gray-300 focus:ring-2 focus:outline-none focus:ring-blue-500"
            />
          </div>
          {(errors.countryCode || errors.mobileNumber) && (
            <p className="text-red-500 text-sm">
              {errors.countryCode || errors.mobileNumber}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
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
              value={values.password}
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

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 mb-1">
            Confirm Password <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              id="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter Password"
              value={values.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none border-gray-300 focus:ring-blue-500"
            />
            {
              showConfirmPassword ?
                <EyeOff
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-2 text-sm text-blue-600"
                /> :
                <Eye
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-2 text-sm text-blue-600"
                />
            }
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Button */}
        <div className="flex justify-center pt-6 py-3">
          <button
            type="submit"
            disabled={isLoading}
            className={`font-semibold transition shadow-md px-5 py-2 rounded-lg w-full ${isLoading
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600'
              } text-white`}
          >
            {isLoading ? 'Submitting...' : 'Next'}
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
        Already Registered? <NavLink to="/login"><span className="text-blue-800 underline">Login here</span></NavLink>
      </div>
    </div>
  );
};

export default SignUp;