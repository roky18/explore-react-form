import React from "react";

const ProductTable = ({ products }) => {
  return (
    <div>
      <h3>Products: {products.length}</h3>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Produc</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{product.Name}</td>
              <td>{product.price}</td>
              <td>{product.Quantity}</td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
