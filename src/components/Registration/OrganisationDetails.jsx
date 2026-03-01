import { useState } from "react";

const OrganisationDetails = ({ nextStep, prevStep, updateData }) => {
  const [values, setValues] = useState({
    organisationName: "",
    address: "",
  });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleNext = (e) => {
    e.preventDefault();
    updateData(values);
    nextStep();
  };

  return (
    <form onSubmit={handleNext}>
      <h2>Organisation Details</h2>

      <input
        name="organisationName"
        placeholder="Organisation Name"
        onChange={handleChange}
        required
      />

      <input
        name="address"
        placeholder="Address"
        onChange={handleChange}
        required
      />

      <div>
        <button type="button" onClick={prevStep}>
          Back
        </button>
        <button type="submit">Next</button>
      </div>
    </form>
  );
};

export default OrganisationDetails;