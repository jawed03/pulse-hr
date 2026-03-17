import { useState } from "react";
import authService from "../services/authService";

const OrganisationDetails = ({ nextStep, prevStep, userEmail }) => {
  const [values, setValues] = useState({
    name : "",
    email: "",
    countryCode: "+91",
    phone: "",
    website: "",
  });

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

    if (!values.name.trim()) {
      newErrors.name = "Organisation name is required.";
    }
    if (!values.email) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!values.countryCode) {
      newErrors.countryCode = "Country code is required.";
    }
    if (!values.phone) {
      newErrors.phone = "Mobile number is required.";
    } else if (!/^[0-9]{10}$/.test(values.phone)) {
      newErrors.phone = "Enter valid 10 digit number.";
    }
    return newErrors;
  }

  const handleNext = async (e) => {
    e.preventDefault();
    setApiError('');

    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);

      try {
        const result = await authService.createOrganisation({email: userEmail, values});

        if (result.success) {
          // Store organisation data for completion step
          localStorage.setItem('organisation', JSON.stringify(result.data));
          
          nextStep();
        } else {
          setApiError(result.message);
        }
      } catch (error) {
        setApiError('Network error. Please check your connection and try again.');
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="w-full max-w-lg p-6 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-semibold pb-3">Organisation Details</h2>
      <p className="text-gray-700 text-m pb-6">Provide the details of your organisation.</p>

      <form onSubmit={handleNext} className="space-y-5">

        {/* Name */}
        <div>
          <label htmlFor="name" className="text-sm font-medium text-gray-700 mb-1">
            Organisation Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Organisation Name"
            autoComplete="given-name"
            value={values.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">
              {errors.name}
            </p>
          )}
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
            placeholder="Organisation Email Address"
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
          <label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-1">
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
              name="phone"
              id="phone"
              placeholder="Organisation Mobile Number"
              autoComplete="tel"
              value={values.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border-t border-b border-r rounded-r-lg border-gray-300 focus:ring-2 focus:outline-none focus:ring-blue-500"
            />
          </div>
          {(errors.countryCode || errors.phone) && (
            <p className="text-red-500 text-sm">
              {errors.countryCode || errors.phone}
            </p>
          )}
        </div>

        {/* Website URL */}
        <div>
          <label htmlFor="website" className="text-sm font-medium text-gray-700 mb-1">
            Website URL
          </label>
          <div className="relative">
            <input
              type="text"
              name="website"
              id="website"
              placeholder="www.yourorganisation.com"
              value={values.website}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none border-gray-300 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Button */}
        <div className="w-full flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            disabled={isLoading}
            className="px-5 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
          >
            Back
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className={`px-5 py-2 rounded-lg transition ${isLoading
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
              } text-white`}
          >
            {isLoading ? 'Creating Account...' : 'Next'}
          </button>
        </div>

        {/* API Error Message */}
        {apiError && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm text-center">{apiError}</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default OrganisationDetails;