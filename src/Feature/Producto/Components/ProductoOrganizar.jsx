import ProductoCard from './ProductoCard';
import styles from './ProductoOrganizar.module.css';

export default function ProductoOrganizar({ productos }) {
  return (
    <div className={styles.grid}>
      {productos.map((producto) => (
        <ProductoCard key={producto.id} producto={producto} />
      ))}
    </div>
  );
}