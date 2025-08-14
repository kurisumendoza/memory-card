import StatField from '../StatField/StatField';
import Button from '../../shared/Button/Button';
import QuitGame from '../QuitGame/QuitGame';
import Timer from '../Timer/Timer';
import styles from './StatusSection.module.css';
import logo from '../../../assets/title-stylized.png';
import image from '../../../assets/poring-family.png';
import { useState } from 'react';

// setGameData will be deleted if it's not needed when quitting the game
function StatusSection({
  difficulty,
  gameData,
  bestTime,
  timerState,
  setTimerState,
  setBestTime,
  setIsOpen,
  setPopupContent,
  setIsGame,
}) {
  const handleClick = () => {
    setIsOpen(true);
    setPopupContent(<QuitGame setIsOpen={setIsOpen} setIsGame={setIsGame} />);
  };

  // Matches display of Time and Best Time when Best Time is updated
  const [currentBest, setCurrentBest] = useState(null);

  return (
    <>
      <img className={styles.gameLogo} src={logo} alt="" />
      <div className={styles.statContainer}>
        <div className={styles.statusDetails}>
          <StatField
            stat="TIME"
            value={
              <Timer
                difficulty={difficulty}
                bestTime={bestTime}
                timerState={timerState}
                setTimerState={setTimerState}
                setBestTime={setBestTime}
                currentBest={currentBest}
                setCurrentBest={setCurrentBest}
              />
            }
          />
          <StatField
            stat="BEST"
            value={currentBest || bestTime[difficulty].display}
          />
          <StatField stat="DIFF." value={difficulty} />
          <StatField stat="COUNT" value={gameData.count} />
          <StatField stat="TRIES" value={gameData.tries} />
          <StatField stat="KILLS" value={gameData.kills} />
        </div>
        <Button
          className={styles.quitBtn}
          text="Quit Game"
          onClick={handleClick}
          defaultStyle={true}
        />
      </div>
      <img className={styles.imageDecor} src={image} alt="" />
    </>
  );
}

export default StatusSection;
