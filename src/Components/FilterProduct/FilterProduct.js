let FilterProduct = ({ updateProductList, products }) => {

  function handleFilter(event) {
    const value = event.target.value;

    if (value === "all") {
      updateProductList(products);  // restore full list
    } else if (value === "available") {
      updateProductList(products.filter(item => item.isAvailable === true));
    } else if (value === "unavailable") {
      updateProductList(products.filter(item => item.isAvailable === false));
    }
  }

  return (
    <div className="filter-area">
      <select name="isAvailable" onChange={handleFilter}>  9
        <option value="all">All</option>
        <option value="available">Available</option>
        <option value="unavailable">Unavailable</option>
      </select>
    </div>
  );
}

export default FilterProduct;