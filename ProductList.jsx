import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems } from './CartSlice.jsx';

export const categories = [
  { name: 'Air-Purifying Plants', plants: [
    ['Snake Plant', 18], ['Spider Plant', 12], ['Peace Lily', 24],
    ['Rubber Plant', 28], ['Areca Palm', 32], ['Boston Fern', 20]
  ] },
  { name: 'Succulents', plants: [
    ['Aloe Vera', 14], ['Jade Plant', 16], ['Echeveria', 10],
    ['Haworthia', 12], ['Christmas Cactus', 19], ['Golden Barrel Cactus', 13]
  ] },
  { name: 'Leafy Houseplants', plants: [
    ['Monstera Deliciosa', 35], ['Golden Pothos', 17], ['Heartleaf Philodendron', 19],
    ['ZZ Plant', 26], ['Chinese Evergreen', 22], ['Calathea', 29]
  ] }
].map((category, row) => ({
  name: category.name,
  plants: category.plants.map(([name, price], col) => ({
    id: row * 6 + col + 1, name, price, row, col
  }))
}));

export function PlantThumbnail({ plant }) {
  return <div className="plant-thumbnail" role="img" aria-label={plant.name}
    style={{ backgroundPosition: (plant.col * 20) + '% ' + (plant.row * 50) + '%' }} />;
}

export const money = value => '$' + value.toFixed(2);

export default function ProductList() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  return (
    <main className="catalog page">
      <div className="page-heading">
        <h1>Find your next plant</h1>
        <p>Explore our collection of 18 beautiful houseplants.</p>
      </div>
      {categories.map(category => (
        <section className="category" key={category.name}>
          <h2>{category.name}</h2>
          <div className="plant-grid">
            {category.plants.map(plant => {
              const added = items.some(item => item.id === plant.id);
              return (
                <article className="plant-card" key={plant.id}>
                  <PlantThumbnail plant={plant} />
                  <div className="plant-details">
                    <h3>{plant.name}</h3>
                    <p className="price">{money(plant.price)}</p>
                    <button className="button" disabled={added} onClick={() => dispatch(addItem(plant))}>
                      {added ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
