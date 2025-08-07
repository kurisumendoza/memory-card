import styles from './GameCard.module.css';

function GameCard({ name = 'Empty', sprite, isEmpty = false }) {
  const emptyCard = <div className={styles.emptyCard}>✕</div>;

  return (
    <div className={styles.card}>
      <div
        className={`${styles.spriteContainer} ${isEmpty ? styles.empty : ''}`}
      >
        {!isEmpty ? sprite : emptyCard}
      </div>
      <p>{name.charAt(0).toUpperCase() + name.slice(1)}</p>
    </div>
  );
}

export default GameCard;
