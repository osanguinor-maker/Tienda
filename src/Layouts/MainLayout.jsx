import { Outlet } from 'react-router-dom';
import Sidebar from '../Shared/Components/Sidebar';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <div>
      <header className={styles.topbar}>
        <span className={styles.icono}>☰</span>
        <div className={styles.textos}>
          <span className={styles.texto}>0192658 Osman Sanguino </span>
          <span className={styles.texto2}>0192683 Estefany Hernández </span>
        </div>
      </header>
      <div className={styles.layout}>
        <Sidebar />
        <main className={styles.contenido}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}