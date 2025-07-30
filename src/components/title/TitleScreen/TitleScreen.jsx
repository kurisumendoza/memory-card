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
        title="LogOn"
        content={
          <>
            <Button className={styles.titleBtn} text="Start Game" />
            <Button className={styles.titleBtn} text="Difficulty: Easy" />
            <Button className={styles.titleBtn} text="Records" />
          </>
        }
        footerBtn={
          <>
            <Button
              className={styles.footerBtn}
              text="OK"
              defaultStyle={true}
            />
          </>
        }
      />
    </div>
  );
}

export default TitleScreen;
