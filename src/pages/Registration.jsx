// Registration.js
import React, { useEffect, useState } from "react";
import SignUp from "../components/SignUp";
import VerifyEmail from "../components/VerifyEmail";
import OrganisationDetails from "../components/OrganisationDetails";
import Completed from "../components/Completed";

const Registration = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const updateData = (data) => {
    setFormData({
      ...formData,
      ...data
    });
  };

  // useEffect(() => {
  //     if(step === 4) console.log("This call from registration: " +formData);
      
  //   }, [step])

  const handleFinalSubmit = () => {
    console.log(formData);
  }

  switch (step) {
    case 1:
      return <SignUp nextStep={nextStep} updateData={updateData} />;
    case 2:
      return <VerifyEmail nextStep={nextStep} prevStep={prevStep} />;
    case 3:
      return (
        <OrganisationDetails
          nextStep={nextStep}
          prevStep={prevStep}
          updateData={updateData}
          handleFinalSubmit={handleFinalSubmit}
        />
      );
    case 4:
      return <Completed formData={formData}/>;
    default:
      return null;
  }
};

export default Registration;