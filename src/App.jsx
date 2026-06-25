import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { ShoppingCart, Store, ArrowRight, Trash2 } from 'lucide-react';
import { products } from './data/products';

// --- Components ---

const Navbar = ({ cartCount }) => (
  <nav className="navbar">
    <div className="container nav-container">
      <Link to="/" className="logo">
        <Store size={28} />
        TechStore
      </Link>
      <div className="nav-links">
        <Link to="/" className="nav-link">Shop</Link>
        <Link to="/cart" className="cart-btn">
          <ShoppingCart size={24} />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </div>
  </nav>
);

const ProductCard = ({ product, addToCart }) => (
  <div className="product-card">
    <img src={product.image} alt={product.name} className="product-image" />
    <div className="product-info">
      <h3 className="product-title">{product.name}</h3>
      <p className="product-desc">{product.description}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)} className="btn btn-primary">
        Add to Cart
      </button>
    </div>
  </div>
);

// --- Pages ---

const Home = ({ addToCart }) => (
  <div className="container">
    <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
      <h1 style={{ fontSize: '3rem', color: 'var(--accent)' }}>Premium Tech Gear</h1>
      <p style={{ color: 'var(--text-muted)' }}>Discover our latest collection of high-end accessories.</p>
    </header>
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  </div>
);

const Cart = ({ cart, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container cart-page">
      <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
          <Link to="/" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.name}</h3>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(index)}
                  className="btn btn-outline"
                  style={{ padding: '0.5rem', color: 'var(--text-muted)' }}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="cart-total">
              <h3>Total Amount</h3>
              <p>${total.toFixed(2)}</p>
            </div>
            <button className="btn btn-primary">
              Checkout <ArrowRight size={20} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// --- Main App Component ---

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="app-layout">
      <Navbar cartCount={cart.length} />
      <main>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
