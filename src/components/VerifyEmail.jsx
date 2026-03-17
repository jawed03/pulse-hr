import { useState } from "react";
import authService from "../services/authService";

const VerifyEmail = ({ nextStep, prevStep, email }) => {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    setCode(e.target.value);
    if (apiError) setApiError('');
  }

  const handleVerify = async (e) => {
    e.preventDefault();
    setApiError('');

    if (code.length !== 6) {
      setApiError("Please enter a valid 6-digit OTP.");
      return;
    }

    setIsLoading(true);

    try {
      const result = await authService.verifyEmail({email, code});

      if (result.success) {

        console.log(result);
        
        nextStep();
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
    <div className="w-full max-w-lg p-6 bg-white rounded-xl shadow-xl">
      <h2 className="text-3xl font-semibold pb-3">Verify Email</h2>
      <p className="text-gray-700 text-m pb-6">Verify your email address to continue the registration process.</p>

      <form onSubmit={handleVerify}
        className="w-full flex flex-col items-center max-w-md p-6 bg-white rounded-lg space-y-4">

        <div className="w-full">
          <input
            type="text"
            placeholder="Enter a 6-digit OTP"
            value={code}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-center text-lg tracking-widest"
            maxLength={6}
          />
        </div>

        {/* API Error Message */}
        {apiError && (
          <div className="w-full p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm text-center">{apiError}</p>
          </div>
        )}

        <div className="w-full flex items-center justify-evenly pt-6">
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
            disabled={isLoading || code.length !== 6}
            className={`px-5 py-2 rounded-lg transition ${
              isLoading || code.length !== 6
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            } text-white`}
          >
            {isLoading ? 'Verifying...' : 'Next'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyEmail;