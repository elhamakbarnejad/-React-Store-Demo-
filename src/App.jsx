import { useState } from "react";
import "./App.css";
import Breadcrumb from "./components/Breadcrumb/Breadcrumb";
import Navigation from "./components/Navigation/Navigation";

import productsData from "./../data/products.js";
import Product from "./components/Product/Product";

function App() {
  const [products] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [interest, setInterest] = useState([]);
  const AddCartHandler = (id) => {
    const mainProduct = products.find((product) => {
      return product.id === id;
    });
    setCart([...cart, mainProduct]);
  };
  const addInterestHandler = (ID) => {
    console.log(ID)
    const mainProduct = products.find((product) => {
      return product.id === ID;
    });
    setInterest([...interest, mainProduct]);
  };
  const clearCartHandler = () => {
    setCart([]);
  };
  const clearInterestHandler = () => {
    setInterest([]);
  };
  const deleteItemHandler = (ID) => {
    const newCart = cart.filter((product) => {
      return product.id !== ID;
    });
    setCart(newCart);
    
  };
  const deleteItemInterestHandler = (ID) => {
    const newInterest = interest.filter((product) => {
      return product.id !== ID;
    });
    setInterest(newInterest);
    
  };
  return (
    <>
      <Breadcrumb />

      <section
        id="products-row"
        className="container mx-auto grid grid-cols-4 gap-5"
      >
        {products.map((product) => (
          <Product key={product.id} {...product} addCart={AddCartHandler} addInterest={addInterestHandler}/>
        ))}
      </section>

      <Navigation
        cart={cart}
        interest={interest}
        clearCart={clearCartHandler}
        clearInterest={clearInterestHandler}
        deleteItem={deleteItemHandler}
        deleteItemInterest={deleteItemInterestHandler}

      />
    </>
  );
}

export default App;
