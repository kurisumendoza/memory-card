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

  const [okBtn, setOkBtn] = useState();

  const handleOkBtnClick = () => {
    if (okBtn === OPTIONS.START) setIsGame(true);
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
              className={styles.titleBtn}
              text="Start Game"
              onClick={() => setOkBtn(OPTIONS.START)}
            />
            <Button
              className={styles.titleBtn}
              text="Difficulty - Easy"
              onClick={() => setOkBtn(OPTIONS.DIFFICULTY)}
            />
            <Button
              className={styles.titleBtn}
              text="Records"
              onClick={() => setOkBtn(OPTIONS.RECORDS)}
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
