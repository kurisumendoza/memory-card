import { useState } from 'react';
import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import Records from '../Records/Records';
import logo from '../../../assets/title-stylized.png';
import styles from './TitleScreen.module.css';

function TitleScreen({ setIsGame }) {
  const OPTIONS = {
    START: 'start',
    DIFFICULTY: 'difficulty',
    RECORDS: 'records',
  };

  const [activeOption, setActiveOption] = useState(OPTIONS.START);

  const handleOkBtnClick = () => {
    if (activeOption === OPTIONS.START) setIsGame(true);
  };

  return (
    <div className={styles.titleScreen}>
      <div className={styles.titleScreenLogo}>
        <img src={logo} alt="" />
      </div>
      <Window
        title="LogOn"
        content={
          <>
            <Button
              className={`${styles.titleOption} ${
                OPTIONS.START === activeOption ? styles.active : ''
              }`}
              text="Start Game"
              onClick={() => setActiveOption(OPTIONS.START)}
            />
            <Button
              className={`${styles.titleOption} ${
                OPTIONS.DIFFICULTY === activeOption ? styles.active : ''
              }`}
              text="Difficulty - Easy"
              onClick={() => setActiveOption(OPTIONS.DIFFICULTY)}
            />
            <Button
              className={`${styles.titleOption} ${
                OPTIONS.RECORDS === activeOption ? styles.active : ''
              }`}
              text="Records"
              onClick={() => setActiveOption(OPTIONS.RECORDS)}
            />
          </>
        }
        footerBtn={
          <>
            <Button
              className={styles.footerBtn}
              text="OK"
              onClick={handleOkBtnClick}
              defaultStyle={true}
            />
          </>
        }
      />
    </div>
  );
}

export default TitleScreen;
