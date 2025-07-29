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
      <div className={styles.titleBtnsContainer}>
        <Button text="Start Game" />
        {/* 'Easy' will be dynamically changed */}
        <Button text="Difficulty: Easy" />
        <Button text="Records" />
      </div>
    </div>
  );
}

export default TitleScreen;
