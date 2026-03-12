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
    <div className="w-full max-w-lg p-6 bg-white rounded-xl shadow-xl">
      <h2 className="text-3xl font-semibold pb-3">Verify Email</h2>
      <p>Verify your email address to continue the registration process.</p>
      <form onSubmit={handleVerify}
        className="w-full flex flex-col items-center max-w-md p-6 bg-white rounded-lg space-y-4">

        <input
          type="text"
          placeholder="Enter a 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <div className="w-full flex items-center justify-evenly pt-6">
          <button
            type="button"
            onClick={prevStep}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Back
          </button>

          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyEmail;