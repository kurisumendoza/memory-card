import styles from './GameCard.module.css';

function GameCard({ name = 'EMPTY', isEmpty = false }) {
  const emptyCard = <div className={styles.emptyCard}>✕</div>;

  return (
    <div className={styles.card}>
      <div
        className={`${styles.spriteContainer} ${isEmpty ? styles.empty : ''}`}
      >
        {isEmpty ? emptyCard : ''}
      </div>
      <p>{name}</p>
    </div>
  );
}

export default GameCard;
