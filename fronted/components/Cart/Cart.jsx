import React from 'react';
import './Cart.css';

export default function Cart({header,image,price,}) {
 
  return (
    <div className="cart">
      <img src={image} alt=''/>
      <h1>{header}</h1>
      <p>{`${price} руб`}</p>
      <button>Заказать</button>
    </div>
  );
}

