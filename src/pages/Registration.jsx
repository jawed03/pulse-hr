// Registration.js
import { useState } from "react";
import SignUp from "../components/SignUp";
import VerifyEmail from "../components/VerifyEmail";
import OrganisationDetails from "../components/OrganisationDetails";
import Completed from "../components/Completed";

const Registration = () => {
  const [email, setEmail] = useState("");

  const [step, setStep] = useState(1);

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSetEmail = (email) => {
    setEmail(email);
  }

  switch (step) {
    case 1:
      return <SignUp 
              nextStep={nextStep} 
              handleSetEmail={handleSetEmail} 
            />;
    case 2:
      return <VerifyEmail 
              nextStep={nextStep} 
              prevStep={prevStep} 
              email={email} 
            />;
    case 3:
      return (
        <OrganisationDetails
          nextStep={nextStep}
          prevStep={prevStep}
          userEmail={email}
        />
      );
    case 4:
      return <Completed />;
    default:
      return null;
  }
};

export default Registration;