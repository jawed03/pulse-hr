// Registration.js
import React, { useState } from "react";
import SignUp from "./SignUp";
import VerifyEmail from "./VerifyEmail";
import OrganisationDetails from "./OrganisationDetails";
import Completed from "./Completed";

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
    setFormData({ ...formData, ...data });
  };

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
        />
      );
    case 4:
      return <Completed />;
    default:
      return null;
  }
};

export default Registration;