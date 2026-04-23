import React, { useState } from "react";

function Products({ name, description, price, image, isAvailable, count: initialCount, onToggleAvailability }) {

  const [count, setCount] = useState(initialCount || 0);

  let badgeClass = "badge-margin-left-240 badge ";
  badgeClass += isAvailable ? "bg-success" : "bg-danger";

  function displayFormattedProductCount() {
    return count > 0 ? count : "Zero";
  }

  const increaseCount = () => setCount(prev => prev + 1);

  const decreaseCount = () => {
    if (count > 0) setCount(prev => prev - 1);
  };

  return (
    <ul className="list-group shadow">
      <li className="list-group-item">
        <div className="media align-items-lg-center flex-column flex-lg-row p-3 d-flex">

          <div className="media-body order-2 order-lg-1">
            <h5 className="myheader">{name}</h5>
            <p className="MyParagraph">{description}</p>

            <div className="d-flex align-items-center justify-content-start mt-1">

              <h6 className="font-weight-bold my-2" style={{ marginRight: 30 }}>
                ${price}
              </h6>

              <button className="btn btn-primary" onClick={decreaseCount}>-</button>

              <span style={{ margin: "0 10px" }}>
                {displayFormattedProductCount()}
              </span>

              <button className="btn btn-primary" onClick={increaseCount}>+</button>

              <span className={badgeClass}>
                {isAvailable ? "Available" : "Out of Stock"}
              </span>

              
              <button
                className={`btn btn-sm ms-2 ${isAvailable ? "btn-outline-danger" : "btn-outline-success"}`}
                onClick={onToggleAvailability}
              >
                Change Availability
              </button>

            </div>
          </div>

          <img
            src={image}
            alt="product"
            width="200"
            className="ml-lg-5 order-1 order-lg-2"
          />

        </div>
      </li>
    </ul>
  );
}

export default Products;