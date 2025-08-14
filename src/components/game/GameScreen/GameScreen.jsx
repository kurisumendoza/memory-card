import { useEffect, useState, useRef, useCallback } from 'react';
import GameCard from '../GameCard/GameCard';
import StatusSection from '../StatusSection/StatusSection';
import Popup from '../Popup/Popup';
import LoadingScreen from '../LoadingScreen/LoadingScreen';
import Error from '../Error/Error';
import fetchSprite from '../../../api/fetchSprites';
import TIMER_STATES from '../../../constants/timerStates';
import styles from './GameScreen.module.css';

function GameScreen({ difficulty, bestTime, setBestTime, setIsGame }) {
  const [isOpen, setIsOpen] = useState(true);
  const [popupContent, setPopupContent] = useState(<LoadingScreen />);
  const [sprites, setSprites] = useState(Array.from({ length: 15 }));
  const [gameData, setGameData] = useState({ count: 0, tries: 1, kills: 0 });
  const [timerState, setTimerState] = useState(TIMER_STATES.INIT);
  const [isLoading, setIsLoading] = useState(true);

  const monstersRef = useRef(new Set());
  const spritesRef = useRef([]);

  const assignSprites = useCallback(() => {
    setSprites((s) => {
      const spritesArr = [...s];
      const toReplace = difficulty.positioning;

      toReplace.forEach((index, i) => {
        spritesArr[index] = spritesRef.current[i];
      });

      return spritesArr;
    });
  }, [difficulty.positioning]);

  const shuffleSprites = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]]; // swap
    }
    return array;
  };

  useEffect(() => {
    const loading = setTimeout(() => {
      setIsOpen(false);
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(loading);
  }, []);

  useEffect(() => {
    const fetchTimer = setTimeout(() => {
      if (!isLoading && !spritesRef.current.length) {
        setIsOpen(true);
        setPopupContent(<Error setIsGame={setIsGame} />);
      }
    }, 3000);

    return () => clearTimeout(fetchTimer);
  }, [isLoading, setIsGame]);

  useEffect(() => {
    fetchSprite(difficulty.label).then((data) => {
      spritesRef.current = [...data];
      assignSprites();
    });
  }, [difficulty.label, assignSprites]);

  useEffect(() => {
    shuffleSprites(spritesRef.current);
    assignSprites();
  }, [gameData, assignSprites]);

  return (
    <>
      <div className={styles.gameContainer}>
        <div
          className={`${styles.cardsContainer} ${
            isLoading ? styles.loading : ''
          }`}
        >
          {sprites.map((sprite) =>
            sprite ? (
              <GameCard
                key={crypto.randomUUID()}
                name={sprite?.name}
                sprite={<img src={sprite?.sprite} alt="" />}
                monstersRef={monstersRef}
                difficulty={difficulty}
                setGameData={setGameData}
                setIsOpen={setIsOpen}
                setIsGame={setIsGame}
                setPopupContent={setPopupContent}
                setTimerState={setTimerState}
              />
            ) : (
              <GameCard key={crypto.randomUUID()} isEmpty={true} />
            )
          )}
        </div>
        <div
          className={`${styles.statusContainer} ${
            isLoading ? styles.loading : ''
          }`}
        >
          <StatusSection
            difficulty={difficulty.label}
            gameData={gameData}
            bestTime={bestTime}
            timerState={timerState}
            setTimerState={setTimerState}
            setBestTime={setBestTime}
            setIsOpen={setIsOpen}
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
