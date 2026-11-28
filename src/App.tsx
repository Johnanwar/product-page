import { Route, Routes } from 'react-router-dom';
import { AppProviders } from 'app/providers/AppProviders';
import { CartPage } from 'pages/CartPage';
import { NotFoundPage } from 'pages/NotFoundPage';
import { ProductPage } from 'pages/ProductPage/ProductPage';
import { WishlistPage } from 'pages/WishlistPage';

function App() {
  return (
    <AppProviders>
      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route path="/products/:productSlug" element={<ProductPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppProviders>
  );
}

export default App;
