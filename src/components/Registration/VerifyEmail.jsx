import { useState } from "react";

const VerifyEmail = ({ nextStep, prevStep }) => {
  const [otp, setOtp] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Enter valid 6-digit OTP");
      return;
    }

    nextStep();
  };

  return (
    <div className="w-full max-w-md p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold pb-3">Verify Email</h2>
      <span className="text-md">Verify your email address to continue the registration process.</span>
      <form onSubmit={handleVerify}
        className="w-full flex flex-col items-center max-w-md p-6 bg-white rounded-lg shadow space-y-4"
      >

        <input
          type="text"
          placeholder="Enter a 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <div className="w-full flex items-center justify-evenly pt-6">
          <button
            type="button"
            onClick={prevStep}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Back
          </button>

          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyEmail;