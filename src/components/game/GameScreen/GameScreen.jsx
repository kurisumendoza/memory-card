import { useEffect, useState, useRef } from 'react';
import GameCard from '../GameCard/GameCard';
import StatusSection from '../StatusSection/StatusSection';
import Popup from '../Popup/Popup';
import QuitGame from '../QuitGame/QuitGame';
import fetchSprite from '../../../api/fetchSprites';
import styles from './GameScreen.module.css';

function GameScreen({ difficulty, setIsGame }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sprites, setSprites] = useState(Array.from({ length: 15 }));
  const [gameData, setGameData] = useState({ score: 0, tries: 1, kills: 0 });

  const monstersRef = useRef(new Set());

  useEffect(() => {
    fetchSprite(difficulty.label).then((data) => {
      const fetchedSprites = [...data];
      if (difficulty.positioning)
        setSprites((s) => {
          const spritesArr = [...s];
          const toReplace = difficulty.positioning;

          toReplace.forEach((index, i) => {
            spritesArr[index] = fetchedSprites[i];
          });

          return spritesArr;
        });
      else setSprites(data);
    });
  }, [difficulty.label, difficulty.positioning]);

  return (
    <>
      <div className={styles.gameContainer}>
        <div className={styles.cardsContainer}>
          {sprites.map((sprite) =>
            sprite ? (
              <GameCard
                key={crypto.randomUUID()}
                name={sprite?.name}
                sprite={<img src={sprite?.sprite} alt="" />}
                monstersRef={monstersRef}
                setGameData={setGameData}
              />
            ) : (
              <GameCard key={crypto.randomUUID()} isEmpty={true} />
            )
          )}
        </div>
        <div className={styles.statusContainer}>
          <StatusSection
            difficulty={difficulty.label}
            setIsOpen={setIsOpen}
            isOpen={isOpen}
            monstersRef={monstersRef}
            gameData={gameData}
            setGameData={setGameData}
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
