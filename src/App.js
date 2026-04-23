import './App.css';
import CreateProduct from './Components/CreateProducts/CreateProduct';
import FilterProduct from './Components/FilterProduct/FilterProduct';
import Products from './Components/Products/Products';
import { useState } from 'react';

let products = [
  {
    pID: 1,
    pName: 'Fresh Milk',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
    isAvailable: true, count: 25,
    image: 'images/fresh-milk.png',
    price: 12
  },
  {
    pID: 2,
    pName: 'Cottage Cheese',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
    isAvailable: false, count: 25,
    image: "images/cottage-cheese.png",
    price: 10
  },
  {
    pID: 3,
    pName: 'Brocoli',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
    isAvailable: true, count: 8,
    image: "images/brocoli.png",
    price: 15
  },
  {
    pID: 4,
    pName: 'Oranges',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
    isAvailable: true, count: 42,
    image: "images/oranges.png",
    price: 20
  },
  {
    pID: 5,
    pName: 'Olive oil',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit fuga autem maiores necessitatibus.',
    isAvailable: false, count: 0,
    image: "images/olive-oil.png",
    price: 14
  }
];

function App() {
  const [newProductList, updateProductList] = useState(products);

  
  function handleToggleAvailability(pID) {
    updateProductList(prev =>
      prev.map(p =>
        p.pID === pID ? { ...p, isAvailable: !p.isAvailable } : p
      )
    );
  }

  return (
    <div>
      <CreateProduct
        updateProductList={updateProductList}
        newProductList={newProductList}
        allProducts={products}
      />

      <div className="row">
        <div className="col-lg-8 mx-auto">
          {newProductList.map((item) => (
            <Products
              key={item?.pID}
              name={item?.pName}
              description={item?.desc}
              price={item?.price}
              image={item?.image?.startsWith("blob:") ? item.image : `/${item.image}`}
              isAvailable={item?.isAvailable}  
              count={item?.count}
              onToggleAvailability={() => handleToggleAvailability(item.pID)} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;