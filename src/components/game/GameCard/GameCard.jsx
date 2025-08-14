import Victory from '../Victory/Victory';
import GameOver from '../GameOver/GameOver';
import TIMER_STATES from '../../../constants/timerStates';
import styles from './GameCard.module.css';

import { useState, useEffect } from 'react';
import LoadingIcon from '../LoadingIcon/LoadingIcon';

function GameCard({
  name = 'Empty',
  sprite,
  monstersRef,
  difficulty,
  setGameData,
  setIsOpen,
  setIsGame,
  setPopupContent,
  setTimerState,
  isEmpty = false,
}) {
  const [cardContent, setCardContent] = useState(<LoadingIcon />);

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setCardContent(sprite);
    }, 1000);

    return () => clearTimeout(loadingTimer);
  }, [sprite]);

  const emptyCard = <div className={styles.emptyCard}>✕</div>;
  const formattedName = name
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const openVictoryPopup = () => {
    setIsOpen(true);
    setPopupContent(
      <Victory
        setIsOpen={setIsOpen}
        setIsGame={setIsGame}
        setGameData={setGameData}
        setTimerState={setTimerState}
      />
    );
    setTimerState(TIMER_STATES.COMPLETE);
  };

  const openGameOverPopup = () => {
    setIsOpen(true);
    setPopupContent(
      <GameOver
        setIsOpen={setIsOpen}
        setIsGame={setIsGame}
        setTimerState={setTimerState}
      />
    );
    setTimerState(TIMER_STATES.PAUSE);
  };

  const handleClick = () => {
    if (monstersRef.current.size === 0) setTimerState(TIMER_STATES.START);

    if (monstersRef.current.has(formattedName)) {
      setGameData((g) => ({ ...g, count: 0, tries: g.tries + 1 }));
      monstersRef.current.clear();
      openGameOverPopup();
    } else {
      monstersRef.current.add(formattedName);
      setGameData((g) => ({ ...g, count: g.count + 1, kills: g.kills + 1 }));

      if (monstersRef.current.size === difficulty.cards) {
        monstersRef.current.clear();
        openVictoryPopup();
      }
    }
  };

  return (
    <div className={styles.card} onClick={handleClick}>
      <div
        className={`${styles.spriteContainer} ${isEmpty ? styles.empty : ''}`}
      >
        {!isEmpty ? cardContent : emptyCard}
      </div>
      <p>{formattedName}</p>
    </div>
  );
}

export default GameCard;
