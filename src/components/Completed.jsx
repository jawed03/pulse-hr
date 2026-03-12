import React, { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Completed = ({formData}) => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log(formData);
    console.log("Final submission");
    
  })

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">

      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-10 text-center">

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-100 p-4 rounded-full">
            <CheckCircle className="text-blue-600 w-12 h-12" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Registration Successful 🎉
        </h2>

        {/* Description */}
        <p className="text-gray-600 mb-8">
          Your account has been successfully created.
          You can now login and start managing your HR operations.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('/')}
            className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Go to Dashboard
          </button>

          <button 
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition">
            Login
          </button>
        </div>

      </div>
    </div>
  );
};

export default Completed;