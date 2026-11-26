import './App.css';

function Header() {
  return (
    <header>
      <h1>Food Corner</h1>
      <p>Delicious Food for Everyone</p>
    </header>
  );
}

function MenuCard({ name, category, price }) {
  return (
    <div className="menu-card">
      <h2>{name}</h2>
      <p>{category}</p>
      <h3>₹{price}</h3>
    </div>
  );
}

function MenuList() {
  return (
    <div className="menu-list">
      <MenuCard name="Chicken Biryani" category="Main Course" price="180" />
      <MenuCard name="Veg Pizza" category="Fast Food" price="220" />
      <MenuCard name="Masala Dosa" category="South Indian" price="90" />
      <MenuCard name="Ice Cream" category="Dessert" price="60" />
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <p>Food Corner | Thank You for Visiting!</p>
    </footer>
  );
}

function App() {
  return (
    <div>
      <Header />
      <MenuList />
      <Footer />
    </div>
  );
}

export default App;