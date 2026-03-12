import { useState } from "react";
import { NavLink } from "react-router-dom";
import {Eye, EyeOff } from "lucide-react";

const SignUp = ({ nextStep, updateData }) => {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues((prev) => ({ 
      ...prev, 
      [e.target.name]: e.target.value
    }));

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: ""
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!values.firstName.trim()){
      newErrors.firstName = "First name is required.";
    } 
    if (!values.lastName.trim()){
      newErrors.lastName = "Last name is required.";
    }
    if (!values.email) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)){
      newErrors.email = "Enter a valid email address.";
    }
    if (!values.countryCode){
      newErrors.countryCode = "Country code is required.";
    }
    if (!values.mobile) {
      newErrors.mobile = "Mobile number is required.";
    } else if (!/^[0-9]{10}$/.test(values.mobile)){
      newErrors.mobile = "Enter valid 10 digit number.";
    }
    if (!values.password){
      newErrors.password = "Password is required.";
    } else if (values.password.length < 8){
      newErrors.password = "Password must be at least 8 characters long.";
    }
    if(!values.confirmPassword){
      newErrors.confirmPassword = "Confirm password is required.";
    } else if (values.password !== values.confirmPassword){
       newErrors.confirmPassword = "Passwords do not match.";
    }
    return newErrors;
  }

  const handleNext = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if(Object.keys(validationErrors).length === 0){
      updateData(values);
      nextStep();
    } else {
      setErrors(validationErrors);      
    }  
  };

  return (
    <div className="w-full max-w-lg px-6 py-10 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-semibold pb-3">Create Account</h2>
      <p className="text-m pb-6">Fill the details below to create your account.</p>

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
              value = {values.firstName}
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
          <label htmlFor="mobile" className="text-sm font-medium text-gray-700 mb-1">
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
              name="mobile" 
              id="mobile"
              placeholder="Mobile Number"
              autoComplete="tel" 
              value={values.mobile}
              onChange={handleChange} 
              className="w-full px-4 py-2 border-t border-b border-r rounded-r-lg border-gray-300 focus:ring-2 focus:outline-none focus:ring-blue-500" 
            />
          </div>
          {(errors.countryCode || errors.mobile) && (
            <p className="text-red-500 text-sm">
              {errors.countryCode || errors.mobile}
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
            type= {showPassword ? "text": "password"} 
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
            type={showConfirmPassword ? "text": "password"} 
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
              className="bg-blue-500 text-white font-semibold hover:bg-blue-600 transition shadow-md px-5 py-2 rounded-lg w-full"
            > Next</button>
        </div>
      </form>

      <div className="text-md">
        Already Registered? <NavLink to="/login"><span className="text-blue-800 underline">Login here</span></NavLink>
      </div>
    </div>
  );
};

export default SignUp;