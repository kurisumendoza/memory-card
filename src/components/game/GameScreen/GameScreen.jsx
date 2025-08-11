import { useEffect, useState, useRef, useCallback } from 'react';
import GameCard from '../GameCard/GameCard';
import StatusSection from '../StatusSection/StatusSection';
import Popup from '../Popup/Popup';
import fetchSprite from '../../../api/fetchSprites';
import styles from './GameScreen.module.css';

function GameScreen({ difficulty, setIsGame }) {
  const [isOpen, setIsOpen] = useState(false);
  const [popupContent, setPopupContent] = useState();
  const [sprites, setSprites] = useState(Array.from({ length: 15 }));
  const [gameData, setGameData] = useState({ score: 0, tries: 1, kills: 0 });

  const monstersRef = useRef(new Set());
  const spritesRef = useRef([]);

  const assignSprites = useCallback(() => {
    if (difficulty.positioning)
      setSprites((s) => {
        const spritesArr = [...s];
        const toReplace = difficulty.positioning;

        toReplace.forEach((index, i) => {
          spritesArr[index] = spritesRef.current[i];
        });

        return spritesArr;
      });
    else setSprites(spritesRef.current);
  }, [difficulty.positioning]);

  const shuffleSprites = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]]; // swap
    }
    return array;
  };

  useEffect(() => {
    fetchSprite(difficulty.label).then((data) => {
      spritesRef.current = [...data];
      assignSprites();
    });
    console.log('re-rendered');
  }, [difficulty.label, assignSprites]);

  useEffect(() => {
    shuffleSprites(spritesRef.current);
    assignSprites();
  }, [gameData, assignSprites]);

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
                setIsOpen={setIsOpen}
                setIsGame={setIsGame}
                setPopupContent={setPopupContent}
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
            gameData={gameData}
            setPopupContent={setPopupContent}
            setIsGame={setIsGame}
          />
        </div>
        <Popup isOpen={isOpen} content={popupContent} />
      </div>
    </>
  );
}

export default GameScreen;
