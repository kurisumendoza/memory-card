import Button from '../../shared/Button/Button';
import styles from './TitleScreen.module.css';

function TitleScreen() {
  return (
    <>
      <header>Memory Game</header>
      <div className={styles.titleBtnsContainer}>
        <Button text="Start Game" />
        {/* 'Easy' will be dynamically changed */}
        <Button text="Difficulty: Easy" />
        <Button text="Reset Records" />
      </div>
      <div className={styles.recordsContainer}></div>
    </>
  );
}

export default TitleScreen;
