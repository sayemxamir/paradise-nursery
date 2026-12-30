import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import { selectCartCount } from './CartSlice.jsx';
import './App.css';

function readPage() {
  const hash = window.location.hash.slice(1);
  return ['plants', 'cart'].includes(hash) ? hash : 'home';
}

export default function App() {
  const [page, setPage] = useState(readPage);
  const count = useSelector(selectCartCount);

  useEffect(() => {
    const onHashChange = () => { setPage(readPage()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <>
      <header className="navbar">
        <a href="#home" className="brand"><span aria-hidden="true">❧</span> Paradise Nursery</a>
        <nav aria-label="Main navigation">
          <a href="#home" aria-current={page === 'home' ? 'page' : undefined}>Home</a>
          <a href="#plants" aria-current={page === 'plants' ? 'page' : undefined}>Plants</a>
          <a href="#cart" className="cart-link" aria-current={page === 'cart' ? 'page' : undefined}>
            <span aria-hidden="true">🛒</span> Cart <span className="cart-count" aria-label={count + ' items'}>{count}</span>
          </a>
        </nav>
      </header>
      {page === 'home' && (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">Grow your happy place</p>
              <h1>Paradise<br />Nursery</h1>
              <p>Beautiful houseplants for a calmer, greener home.</p>
              <a className="button" href="#plants">Get Started</a>
            </div>
          </section>
          <AboutUs />
        </main>
      )}
      {page === 'plants' && <ProductList />}
      {page === 'cart' && <CartItem />}
      <footer>Paradise Nursery · Bring nature home.</footer>
    </>
  );
}
