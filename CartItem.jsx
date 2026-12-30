import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems, selectCartCount, selectCartTotal, removeItem, updateQuantity } from './CartSlice.jsx';
import { PlantThumbnail, money } from './ProductList.jsx';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const [checkoutMessage, setCheckoutMessage] = useState(false);

  return (
    <main className="page cart-page">
      <div className="page-heading"><h1>Your Shopping Cart</h1><p>{count} {count === 1 ? 'plant' : 'plants'} in your cart</p></div>
      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {items.length === 0 && <p className="empty-cart">Your cart is empty. Explore our plant collection to get started.</p>}
          {items.map(item => (
            <article className="cart-item" key={item.id}>
              <PlantThumbnail plant={item} />
              <div className="cart-item-details">
                <h2>{item.name}</h2>
                <p>Unit price: {money(item.price)}</p>
                <div className="quantity">
                  <button aria-label={'Decrease ' + item.name} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                  <span aria-label="Quantity">{item.quantity}</span>
                  <button aria-label={'Increase ' + item.name} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                </div>
              </div>
              <div className="cart-item-end">
                <strong>{money(item.price * item.quantity)}</strong>
                <button className="delete" onClick={() => dispatch(removeItem(item.id))}>Delete</button>
              </div>
            </article>
          ))}
        </section>
        <aside className="summary">
          <h2>Order summary</h2>
          <div className="total"><span>Total cart amount</span><strong>{money(total)}</strong></div>
          <button className="button" disabled={!items.length} onClick={() => setCheckoutMessage(true)}>Checkout</button>
          {checkoutMessage && <p role="status">Coming Soon — checkout is not available yet.</p>}
          <a href="#plants" className="button outline">Continue Shopping</a>
        </aside>
      </div>
    </main>
  );
}
