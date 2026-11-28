import { Route, Routes } from 'react-router-dom';
import { AppProviders } from 'app/providers/AppProviders';
import { ProductPage } from 'pages/ProductPage/ProductPage';

function App() {
  return (
    <AppProviders>
      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route path="/products/:productSlug" element={<ProductPage />} />
        <Route path="*" element={<ProductPage />} />
      </Routes>
    </AppProviders>
  );
}

export default App;
