import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductoPorId } from '../Service/productoService';
import styles from './ProductoDetallePage.module.css';

export default function ProductoDetallePage() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [imagenActiva, setImagenActiva] = useState(0);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const data = await getProductoPorId(id);
        console.log(data);
        setProducto(data);
      } catch (error) {
        console.error('Error al cargar el producto:', error);
      } finally {
        setCargando(false);
      }
    };

    fetchProducto();
  }, [id]);

  if (cargando) return <p>Cargando...</p>;
  if (!producto) return <p>Producto no encontrado</p>;

  const imagenes = producto.images?.map(img => img.replace(/[\[\]"]/g, '').trim()) || [];

  return (
    <div className={styles.container}>
      {/* Columna de miniaturas */}
      <div className={styles.miniaturas}>
        {imagenes.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`${producto.title} ${index + 1}`}
            className={`${styles.miniatura} ${index === imagenActiva ? styles.activa : ''}`}
            onClick={() => setImagenActiva(index)}
          />
        ))}
      </div>

      {/* Imagen principal */}
      <div className={styles.imagenPrincipal}>
        <img src={imagenes[imagenActiva]} alt={producto.title} />
          <div className={styles.descripcionCompleta}>
            <h2>Descripcion</h2>
          <p>{producto.description}</p>
        </div>
      </div>

      {/* Información */}
      <div className={styles.info}>
        <span className={styles.etiqueta}>Nuevo</span>
        <h1 className={styles.titulo}>{producto.title}</h1>

        <span className={styles.badge}>Ahora</span>

        <p className={styles.precio}>${producto.price}</p>

        <p className={styles.envio}>📦 Envío gratis</p>

        

        

      

        <div className={styles.descripcionBox}>
          <h3>Acerca de este producto</h3>
          <p>{producto.description}</p>
        </div>

        <div className={styles.botones}>
          <button className={styles.btnComprar}>Comprar ahora</button>
          <button className={styles.btnCarrito}>Agregar al carrito</button>
        </div>
      </div>
    </div>
  );
}