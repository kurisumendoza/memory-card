import { useState } from 'react';
import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import Reset from './Reset';
import DIFFICULTY from '../../../constants/difficulty';
import styles from './Records.module.css';

function Records({ bestTime, setBestTime, setActiveWindow }) {
  const [isResetting, setIsResetting] = useState();

  return (
    <>
      {isResetting ? (
        <Reset
          setBestTime={setBestTime}
          setIsResetting={setIsResetting}
          setActiveWindow={setActiveWindow}
        />
      ) : (
        <Window
          title="Best Time"
          content={
            <div className={styles.records}>
              <div className={styles.difficultyRecord}>
                <div>{DIFFICULTY.EASY.label}: </div>
                <div>{bestTime[DIFFICULTY.EASY.label].display}</div>
              </div>
              <div className={styles.difficultyRecord}>
                <div>{DIFFICULTY.NORMAL.label}: </div>
                <div>{bestTime[DIFFICULTY.NORMAL.label].display}</div>
              </div>
              <div className={styles.difficultyRecord}>
                <div>{DIFFICULTY.HARD.label}: </div>
                <div>{bestTime[DIFFICULTY.HARD.label].display}</div>
              </div>
            </div>
          }
          footerBtn={
            <>
              <Button
                text="reset"
                onClick={() => setIsResetting(true)}
                defaultStyle={true}
              />
              <Button
                text="back"
                onClick={() => setActiveWindow()}
                defaultStyle={true}
              />
            </>
          }
        />
      )}
    </>
  );
}

export default Records;
