import { useState } from "react";

const UseInputField = (defaultValue) => {
  const [fieldvalue, setfieldvalue] = useState(defaultValue);

  const handlefieldOnChange = (e) => {
    setfieldvalue(e.target.value);
  };
  return [fieldvalue, handlefieldOnChange];
};

export default UseInputField;
