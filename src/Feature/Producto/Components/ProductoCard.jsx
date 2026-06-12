import { Link } from 'react-router-dom';
import styles from './ProductoCard.module.css';

export default function ProductoCard({ producto }) {
  return (
    <div className={styles.card}>
      <img 
        src={producto.images?.[0]} 
        alt={producto.title} 
        className={styles.imagen} 
      />
      
      <div className={styles.contenido}>
        <Link to={`/productos/${producto.id}`} className={styles.titulo}>
          {producto.title}
        </Link>

        <p className={styles.descripcion}>
          {producto.description?.slice(0, 120)}...
        </p>

        <span className={styles.precio}>${producto.price}</span>
      </div>
    </div>
  );
}