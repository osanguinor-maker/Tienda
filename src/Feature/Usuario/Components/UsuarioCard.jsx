import styles from './UsuarioCard.module.css';

export default function UsuarioCard({ usuario }) {
  return (
    <div className={styles.card}>
      <img src={usuario.avatar} alt={usuario.name} className={styles.avatar} />

      <div className={styles.info}>
        <h3 className={styles.nombre}>{usuario.name}</h3>
        <p className={styles.email}>{usuario.email}</p>
      </div>
    </div>
  );
}