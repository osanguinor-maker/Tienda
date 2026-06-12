import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    
    <aside className={styles.sidebar}>
      
      <nav className={styles.nav}>
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? `${styles.link} ${styles.activo}` : styles.link}
        >
          📦 Productos
        </NavLink>

        <NavLink 
          to="/usuarios" 
          className={({ isActive }) => isActive ? `${styles.link} ${styles.activo}` : styles.link}
        >
          👤 Usuarios
        </NavLink>
      </nav>
    </aside>
  );
}