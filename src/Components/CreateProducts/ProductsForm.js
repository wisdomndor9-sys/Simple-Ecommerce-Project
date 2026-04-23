import React, { useState, useRef } from "react";

function ProductForm({ updateProductList, newProductList })  {  
  const fileInputRef = useRef(null);

  const [product, setProduct] = useState({
    pName: "",
    price: "",
    desc: "",
    isAvailable: false,
    image: null
  });

  function handleChange(event) {
    const { id, value, type, checked, files } = event.target;
    setProduct({
      ...product,
      [id]: type === "checkbox"
        ? checked
        : type === "file"
        ? files[0]
        : value
    });
  }

  function createProductEventHandler(event) {
  event.preventDefault();

  const newItem = {
    pID: Date.now(),
    pName: product.pName,
    desc: product.desc,
    price: product.price,
    isAvailable: product.isAvailable,
    image: product.image ? URL.createObjectURL(product.image) : "images/default.png"
  };

  updateProductList([...newProductList, newItem]);


  setProduct({
    pName: "",
    price: "",
    desc: "",
    isAvailable: false,
    image: null
  });

  if (fileInputRef.current) fileInputRef.current.value = ""; 
}

return (
<form className="row g-3" onSubmit={createProductEventHandler}>

<div className="col-md-6">
<label htmlFor="pName">Product Name</label>
<input
type="text"
className="form-control"
id="pName"
placeholder="Product Name"
value={product.pName}
onChange={handleChange}
/>
</div>

<div className="col-md-6">
<label htmlFor="price">Product Price</label>
<input
type="number"
className="form-control"
id="price"
placeholder="Product Price"
value={product.price}
onChange={handleChange}
/>
</div>

<div className="form-group">
<label htmlFor="desc">Product Description</label>
<input
type="text"
className="form-control"
id="desc"
placeholder="Product Description"
value={product.desc}
onChange={handleChange}
/>
</div>

<div className="form-check form-switch">
<input
className="form-check-input"
type="checkbox"
id="isAvailable"
checked={product.isAvailable}
onChange={handleChange}
/>

<label
className="form-check-label"
htmlFor="isAvailable">
Is product available in stock?
</label>
</div>

<div className="form-group">
<label htmlFor="image">Select product image</label>
<input
  type="file"
  className="form-control"
  id="image"
  ref={fileInputRef}   
  onChange={handleChange}
/>
</div>

<button
type="submit"
className="btn btn-primary">
Add Product
</button>

</form>
);

}

export default ProductForm;
