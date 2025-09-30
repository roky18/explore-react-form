import React from "react";

const FOrm100 = () => {
  const handleformAction = (formData) => {
    console.log(formData.get("Name"));
    console.log(formData.get("Email"));
  };
  return (
    <div>
      <form action={handleformAction}>
        <input type="text" name="Name" placeholder="Name" />
        <br />
        <input type="email" name="Email" placeholder="Email" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default FOrm100;
