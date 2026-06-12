import { useEffect, useState } from 'react';
import { getUsuarios } from '../Service/UsuarioService';
import UsuarioCard from '../Components/UsuarioCard';
import styles from './UsuarioListaPage.module.css';

export default function UsuarioListaPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const data = await getUsuarios();
        setUsuarios(data);
      } catch (error) {
        console.error('Error al cargar usuarios:', error);
      } finally {
        setCargando(false);
      }
    };

    fetchUsuarios();
  }, []);

  if (cargando) return <p>Cargando usuarios...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Users</h1>
      <div className={styles.grid}>
        {usuarios.map((usuario) => (
          <UsuarioCard key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </div>
  );
}