import react from 'react';
import './App.css';

function Header() {
  return (
    <header>
      <h1>My Tech Store</h1>
      <p>Explore our latest products</p>
    </header>
  );
}

function ProductCard({ name, price, description }) {
  return (
    <div className="product">
      <h2>{name}</h2>
      <p>{description}</p>
      <h3>Price: ₹{price}</h3>
      <button>Buy Now</button>
    </div>
  );
}

function ProductList() {
  return (
    <div className="products">
      <ProductCard
        name="Laptop"
        price="55000"
        description="Powerful laptop for students"
      />

      <ProductCard
        name="Headphones"
        price="2000"
        description="Wireless Bluetooth headphones"
      />

      <ProductCard
        name="Smart Watch"
        price="3500"
        description="Modern smart watch"
      />
    </div>
  );
}

function Footer() {
  return <footer>Copyright 2026 My Tech Store</footer>;
}

function App() {
  return (
    <div>
      <Header />
      <ProductList />
      <Footer />
    </div>
  );
}

export default App;