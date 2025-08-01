import GameCard from '../GameCard/GameCard';
import StatusSection from '../StatusSection/StatusSection';
import styles from './GameScreen.module.css';

function GameScreen({ difficulty }) {
  const cardCount = Array.from({ length: 15 }); // temporary card count

  return (
    <>
      <div className={styles.gameContainer}>
        <div className={styles.cardsContainer}>
          {cardCount.map(() => (
            <GameCard key={crypto.randomUUID()} isEmpty={true} />
          ))}
        </div>
        <div className={styles.statusContainer}>
          <StatusSection difficulty={difficulty} />
        </div>
      </div>
    </>
  );
}

export default GameScreen;
