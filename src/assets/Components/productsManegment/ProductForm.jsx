import React, { useState } from "react";

const ProductForm = ({ handleAddProduct }) => {
  const [error, setError] = useState("");
  const handleProductSubmit = (e) => {
    e.preventDefault();

    const Name = e.target.Name.value;
    const price = e.target.price.value;
    const Quantity = e.target.Quantity.value;
    // console.log(name, price, Quantity);
    // <-----Validity------->
    if (Name.length === 0) {
      setError("Plase Provide a product name");
      return;
    } else if (price.length === 0) {
      setError("Please provide a Price");
      return;
    } else if (price < 0) {
      setError("price can not be negative");
      return;
    } else {
      setError("");
    }

    const newProduct = {
      Name,
      price,
      Quantity,
    };
    // console.log(newProduct);
    // if (!error) {} ----> eta diye o kora jay mane r valu add hobe na jodi error hoy
    handleAddProduct(newProduct);
  };
  return (
    <div>
      <h3>Add a product</h3>
      <form onSubmit={handleProductSubmit}>
        <input type="text" name="Name" placeholder="ProducName" />
        <br />
        <input type="text" name="price" placeholder="Producprice" />
        <br />
        <input type="text" name="Quantity" placeholder="ProducQuantity" />
        <br />
        <input type="Submit" value="Submit" />
      </form>
      <h1 style={{ color: "red" }}>{error}</h1>
    </div>
  );
};

export default ProductForm;
