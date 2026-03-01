import { useState } from "react";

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

  const handleChange = (e) => {
    setValues({ 
      ...values, 
      [e.target.name]: e.target.value
    });
  };

  const handleNext = (e) => {
    e.preventDefault();

    if(!values.firstName || !values.lastName || !values.email || !values.countryCode || !values.mobile || !values.password || !values.confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if(values.password.length < 8 || values.confirmPassword.length < 8) {
      alert("Password must be at least 8 characters long");
      return;
    }

    if (values.password !== values.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    updateData(values);
    nextStep();
  };

  return (
    <div className="w-full max-w-lg p-6 bg-white rounded-lg shadow ">
      <h2 className="text-2xl font-bold pb-3">Create Account</h2>

      <form onSubmit={handleNext} className="space-y-5">
        {/* Name */}
        <div className="grid md:grid-cols-2 gap-4">

          {/* First Name */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-red-600">*</span>
            </label>
            <input
              name="firstName" 
              placeholder="First Name" 
              onChange={handleChange} 
              required 
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1">
             Last Name <span className="text-red-600">*</span>
          </label>
            <input
              name="lastName" 
              placeholder="Last Name" 
              onChange={handleChange} 
              required 
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            onChange={handleChange} 
            required 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>
  
        {/* Mobile Number */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1">
             Mobile Number <span className="text-red-600">*</span>
          </label>

          <div className="flex">
            <select 
              name="countryCode" 
              value={values.countryCode}
              onChange={handleChange}
              className="px-3 py-2 border border-gray-300 rounded-l-lg bg-gray-50 focus:ring-blue-500 outline-none">
              <option value="+91">IN +91</option>
              <option value="+1">US +1</option>
              <option value="+44">GB +44</option>
            </select>

            <input 
              type="tel"
              name="mobile" 
              placeholder="Mobile Number" 
              onChange={handleChange} 
              required 
              className="w-full px-4 py-2 border-t border-b border-r rounded-r-lg border-gray-300 focus:ring-2 focus:outline-none focus:ring-blue-500" 
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input 
            type="password" 
            name="password" 
            placeholder="Min. 8 characters" 
            onChange={handleChange} 
            required 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none border-gray-300 focus:ring-blue-500" 
            />
          </div>
          {/* Icon */}
        </div>
        
          {/* Confirm Password */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1">
             Confirm Password <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input 
            type="password" 
            name="confirmPassword" 
            placeholder="Re-enter Password" 
            onChange={handleChange} 
            required 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none border-gray-300 focus:ring-blue-500" 
            />
          </div>
          {/* Icon */}
        </div>

        {/* Button */}
        <div className="flex justify-end py-4">
            <button 
              type="submit" 
              className="bg-blue-500 w-full text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
            > Next</button>
        </div>
      </form>
    </div>
  );
};

export default SignUp;