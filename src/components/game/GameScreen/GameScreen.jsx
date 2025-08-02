import { useState } from 'react';
import GameCard from '../GameCard/GameCard';
import StatusSection from '../StatusSection/StatusSection';
import Popup from '../Popup/Popup';
import QuitGame from '../QuitGame/QuitGame';
import styles from './GameScreen.module.css';

function GameScreen({ difficulty, setIsGame }) {
  const [isOpen, setIsOpen] = useState(false);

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
          <StatusSection
            difficulty={difficulty}
            setIsOpen={setIsOpen}
            isOpen={isOpen}
          />
        </div>
        <Popup
          isOpen={isOpen}
          content={<QuitGame setIsOpen={setIsOpen} setIsGame={setIsGame} />}
        />
      </div>
    </>
  );
}

export default GameScreen;
