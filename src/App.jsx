import { HashRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage.jsx';
import CartPage from './pages/CartPage.jsx';
import MapPage from './pages/MapPage.jsx';
import useCartStore from './store/cartStore.js';

export default function App() {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <HashRouter>
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="site-name" to="/">Магазин техники</NavLink>
          <nav className="navigation" aria-label="Основная навигация">
            <NavLink to="/" end>Каталог</NavLink>
            <NavLink to="/cart">Корзина ({cartCount})</NavLink>
            <NavLink to="/map">Пункты выдачи</NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </HashRouter>
  );
}
