import ProductForm from "./ProductsForm"
import React from "react";
import FilterProduct from "../FilterProduct/FilterProduct";

function CreateProduct({ updateProductList, newProductList, allProducts }) {  
  return (
    <div className="row">
      <div className="col-lg-8 mx-auto">
        <div>
          <FilterProduct 
         updateProductList={updateProductList} 
         products={allProducts} 
       />
        </div>
        <ProductForm 
          updateProductList={updateProductList}   
          newProductList={newProductList}
        />
      </div>
    </div>
  );
}

export default CreateProduct