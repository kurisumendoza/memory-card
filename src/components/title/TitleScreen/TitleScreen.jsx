import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import Records from '../Records/Records';
import logo from '../../../assets/title-stylized.png';
import styles from './TitleScreen.module.css';

function TitleScreen() {
  return (
    <div className={styles.titleScreen}>
      <div className={styles.titleScreenLogo}>
        <img src={logo} alt="" />
      </div>
      <Window
        className={styles.titleBtnsContainer}
        content={
          <>
            <Button text="Start Game" />
            <Button text="Difficulty: Easy" />
            <Button text="Records" />
          </>
        }
      />
    </div>
  );
}

export default TitleScreen;
