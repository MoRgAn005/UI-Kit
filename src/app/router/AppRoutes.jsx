import { Navigate, Route, Routes } from 'react-router-dom';
import { CatalogPage } from '@/pages/catalog';
import { CartPage } from '@/pages/cart';
import { PickupPage } from '@/pages/pickup';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CatalogPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/map" element={<PickupPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
