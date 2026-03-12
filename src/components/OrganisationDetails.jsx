import { useState } from "react";

const OrganisationDetails = ({ nextStep, prevStep, updateData }) => {
  const [values, setValues] = useState({
    organisationName: "",
    organisationEmail: "",
    organisationCountryCode: "",
    organisationMobile: "",
    organisationWebsite: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues((prev) => ({ 
      ...prev, 
      [e.target.name]: e.target.value 
    }));

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: ""
    }))

  };

  const validate = () => {
    let newErrors = {};

    if (!values.organisationName.trim()){
      newErrors.organisationName = "Organisation name is required.";
    }
    if (!values.organisationEmail) {
      newErrors.organisationEmail = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.organisationEmail)){
      newErrors.organisationEmail = "Enter a valid email address.";
    }
    if (!values.organisationCountryCode){
      newErrors.organisationCountryCode = "Country code is required.";
    }
    if (!values.organisationMobile) {
      newErrors.organisationMobile = "Mobile number is required.";
    } else if (!/^[0-9]{10}$/.test(values.organisationMobile)){
      newErrors.organisationMobile = "Enter valid 10 digit number.";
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
    <div className="w-full max-w-lg p-6 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-semibold pb-8">Organisation Details</h2>

      <form onSubmit={handleNext} className="space-y-5">

          {/* Name */}
        <div>
          <label htmlFor="organisationName" className="text-sm font-medium text-gray-700 mb-1">
            Organisation Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="organisationName" 
            id="organisationName"
            placeholder="Organisation Name" 
            autoComplete="given-name"
            value = {values.organisationName}
            onChange={handleChange}  
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.organisationName && (
            <p className="text-red-500 text-sm">
              {errors.organisationName}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="organisationEmail" className="text-sm font-medium text-gray-700 mb-1">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input 
            type="email" 
            name="organisationEmail" 
            id="organisationEmail"
            placeholder="Organisation Email Address"
            autoComplete="email" 
            value={values.organisationEmail}
            onChange={handleChange} 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
          />
          {errors.organisationEmail && (
            <p className="text-red-500 text-sm">
              {errors.organisationEmail}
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
              name="organisationCountryCode"
              value={values.organisationCountryCode}
              onChange={handleChange}
              className="px-1 py-2 border border-gray-300 rounded-l-lg bg-gray-50 focus:ring-2 focus:outline-none focus:ring-blue-500 outline-none cursor-pointer">
              <option value="+91">IN +91 (India)</option>
              <option value="+1">US +1 (USA)</option>
              <option value="+44">GB +44 (UK)</option>
              <option value="+971">AE +971 (UAE)</option>
            </select>

            <input 
              type="tel"
              name="organisationMobile" 
              id="organisationMobile"
              placeholder="Organisation Mobile Number"
              autoComplete="tel" 
              value={values.organisationMobile}
              onChange={handleChange} 
              className="w-full px-4 py-2 border-t border-b border-r rounded-r-lg border-gray-300 focus:ring-2 focus:outline-none focus:ring-blue-500" 
            />
          </div>
          {(errors.organisationCountryCode || errors.organisationMobile) && (
            <p className="text-red-500 text-sm">
              {errors.organisationCountryCode || errors.organisationMobile}
            </p>
          )}
        </div>

        {/* Website URL */}
        <div>
          <label htmlFor="organisationWebsite" className="text-sm font-medium text-gray-700 mb-1">
            Website URL
          </label>
          <div className="relative">
            <input 
            type="text" 
            name="organisationWebsite" 
            id="organisationWebsite"
            placeholder="www.yourorganisation.com" 
            value={values.organisationWebsite}
            onChange={handleChange} 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none border-gray-300 focus:ring-blue-500" 
            />
          </div>
        </div>

        {/* Button */}
        <div className="w-full flex items-center justify-between pt-6 ">
          <button
            type="button"
            onClick={prevStep}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Back
          </button>

          <button
            type="submit"
            onClick={handleNext}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrganisationDetails;