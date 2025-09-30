import React, { useState } from "react";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

const ProductManegment = () => {
  const [products, setProducts] = useState([]);
  const handleAddProduct = (newProduc) => {
    const newProducts = [...products, newProduc];
    setProducts(newProducts);
  };
  return (
    <div>
      <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
      <ProductTable products={products}></ProductTable>
    </div>
  );
};

export default ProductManegment;
