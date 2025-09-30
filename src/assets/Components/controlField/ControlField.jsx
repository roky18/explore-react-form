import React, { useState } from "react";

const ControlField = () => {
  const [Password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submited");
    if (Password.length < 6) {
      setError("Password must be needed 6 characters");
    } else {
      setError("");
    }
  };

  const handlePassONchange = (e) => {
    console.log(e.target.value);
    setPassword(e.target.value);

    if (Password.length < 6) {
      setError("Password must be 6 characters");
    } else {
      setError("");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" name="Email" id="" placeholder="Email" required />
        <br />
        <input
          onChange={handlePassONchange}
          defaultValue={Password}
          type="password"
          name="Password"
          id=""
          placeholder="Password"
          required
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
      <p style={{ color: "red" }}>
        <small>{error}</small>
      </p>
    </div>
  );
};

export default ControlField;
