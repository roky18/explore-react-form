import React from "react";
import UseInputField from "../../../hoaks/UseInputField";

const HoakForm = () => {
  const [name, nameonChange] = UseInputField("");
  const [email, emailonChange] = UseInputField("");
  const [password, passwordonChange] = UseInputField("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submit", name, email, password);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input defaultValue={name} type="text" onChange={nameonChange} />
        <br />
        <input type="email" onChange={emailonChange} name="Email" id="" />
        <br />
        <input type="password" onChange={passwordonChange} name="Password" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HoakForm;
