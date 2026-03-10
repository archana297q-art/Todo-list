import { useState } from "react";

const Cart=()=>{
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Headphones", price: 1500 },
    { id: 3, name: "Keyboard", price: 900 }
  ];

  const [cart, setCart] = useState([]);

  
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  
  const removeCart = (index) => {
    const newCart = cart.filter((item, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div >
      
      <h2>Total Items in Cart:{cart.length} </h2>

      
      <h3>Products:</h3>
      {products.map((product) => (
        
          <li >
            {product.name} - {product.price}
          
          <button onClick={() => addToCart(product)}>Add to Cart </button>
        </li>
      ))}

      
      <h3>Cart Items:</h3>
      {cart.length === 0 && "No items in cart"}

      {cart.map((item,index) => (
      <li >
    {item.name} - {item.price}
    <button onClick={() => removeCart(index)}>
      Remove
    </button>
  </li>
))}

    </div>




  );




}



export default Cart