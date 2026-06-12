import { Routes, Route } from 'react-router-dom';
import MainLayout from '../Layouts/MainLayout';
import ProductoListaPage from '../Feature/Producto/Pages/ProductoListaPage';
import ProductoDetallePage from '../Feature/Producto/Pages/ProductoDetallePage';
import UsuarioListaPage from '../Feature/Usuario/Pages/UsuarioListaPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<ProductoListaPage />} />
        <Route path="/productos/:id" element={<ProductoDetallePage />} />
        <Route path="/usuarios" element={<UsuarioListaPage />} />
      </Route>
    </Routes>
  );
}