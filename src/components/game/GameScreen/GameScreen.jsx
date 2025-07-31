import GameCard from '../GameCard/GameCard';
import styles from './GameScreen.module.css';

function GameScreen() {
  const cardCount = Array.from({ length: 15 }); // temporary card count

  return (
    <>
      <div className={styles.gameContainer}>
        <div className={styles.cardsContainer}>
          {cardCount.map(() => (
            <GameCard key={crypto.randomUUID()} isEmpty={true} />
          ))}
        </div>
        <div className={styles.statusContainer}></div>
      </div>
    </>
  );
}

export default GameScreen;
