import { useEffect, useState } from 'react';
import { getProductos } from '../Service/productoService';
import ProductoOrganizar from '../Components/ProductoOrganizar';
import styles from './ProductoListaPage.module.css';

export default function ProductoListaPage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const data = await getProductos();
        console.log(data);
        setProductos(data);
      } catch (error) {
        console.error('Error al cargar productos:', error);
      } finally {
        setCargando(false);
      }
    };

    fetchProductos();
  }, []);

  if (cargando) return <p>Cargando productos...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Products Available</h1>
      <ProductoOrganizar productos={productos} />
    </div>
  );
}