import { useState } from 'react';
import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import DIFFICULTY from '../../../constants/difficulty';
import styles from './DifficultyOptions.module.css';

function DifficultyOptions({ difficulty, setDifficulty, setActiveWindow }) {
  const [selectedDifficulty, setSelectedDifficulty] = useState(difficulty);

  const confirmDifficulty = () => {
    setDifficulty(selectedDifficulty);
    setActiveWindow();
  };

  return (
    <Window
      title="Choose Difficulty"
      content={
        <>
          <Button
            className={`${styles.difficultyOption} ${
              selectedDifficulty === DIFFICULTY.EASY ? styles.active : ''
            }`}
            text={DIFFICULTY.EASY.label}
            onClick={() => setSelectedDifficulty(DIFFICULTY.EASY)}
          />
          <Button
            className={`${styles.difficultyOption} ${
              selectedDifficulty === DIFFICULTY.NORMAL ? styles.active : ''
            }`}
            text={DIFFICULTY.NORMAL.label}
            onClick={() => setSelectedDifficulty(DIFFICULTY.NORMAL)}
          />
          <Button
            className={`${styles.difficultyOption} ${
              selectedDifficulty === DIFFICULTY.HARD ? styles.active : ''
            }`}
            text={DIFFICULTY.HARD.label}
            onClick={() => setSelectedDifficulty(DIFFICULTY.HARD)}
          />
        </>
      }
      footerBtn={
        <>
          <Button
            className={styles.footerBtn}
            text="OK"
            onClick={confirmDifficulty}
            defaultStyle={true}
          />
          <Button
            className={styles.footerBtn}
            text="back"
            onClick={() => setActiveWindow()}
            defaultStyle={true}
          />
        </>
      }
    />
  );
}

export default DifficultyOptions;
