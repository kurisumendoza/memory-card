import { useState } from 'react';
import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import DifficultyOptions from '../DifficultyOptions/DifficultyOptions';
import Records from '../Records/Records';
import HowToPlay from '../HowToPlay/HowToPlay';
import OPTIONS from '../../../constants/gameOptions';
import logo from '../../../assets/title-stylized.png';
import styles from './TitleScreen.module.css';

function TitleScreen({
  difficulty,
  bestTime,
  setBestTime,
  setIsGame,
  setDifficulty,
}) {
  const [activeWindow, setActiveWindow] = useState();
  const [activeOption, setActiveOption] = useState(OPTIONS.START);

  const handleOkBtnClick = () => {
    if (activeOption === OPTIONS.START) setIsGame(true);
    if (activeOption === OPTIONS.DIFFICULTY)
      setActiveWindow(
        <DifficultyOptions
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          setActiveWindow={setActiveWindow}
        />
      );
    if (activeOption === OPTIONS.RECORDS)
      setActiveWindow(
        <Records
          bestTime={bestTime}
          setBestTime={setBestTime}
          setActiveWindow={setActiveWindow}
        />
      );
    if (activeOption === OPTIONS.HOWTO)
      setActiveWindow(<HowToPlay setActiveWindow={setActiveWindow} />);
  };

  return (
    <div className={styles.titleScreen}>
      <div className={styles.titleScreenLogo}>
        <img src={logo} alt="" />
      </div>
      {activeWindow ? (
        activeWindow
      ) : (
        <Window
          title="LogOn"
          content={
            <>
              <Button
                className={`${styles.titleOption} ${
                  activeOption === OPTIONS.START ? styles.active : ''
                }`}
                text="Start Game"
                onClick={() => setActiveOption(OPTIONS.START)}
              />
              <Button
                className={`${styles.titleOption} ${
                  activeOption === OPTIONS.DIFFICULTY ? styles.active : ''
                }`}
                text={`Difficulty - ${difficulty.label}`}
                onClick={() => setActiveOption(OPTIONS.DIFFICULTY)}
              />
              <Button
                className={`${styles.titleOption} ${
                  activeOption === OPTIONS.RECORDS ? styles.active : ''
                }`}
                text="Records"
                onClick={() => setActiveOption(OPTIONS.RECORDS)}
              />
              <Button
                className={`${styles.titleOption} ${
                  activeOption === OPTIONS.HOWTO ? styles.active : ''
                }`}
                text="How to Play?"
                onClick={() => setActiveOption(OPTIONS.HOWTO)}
              />
            </>
          }
          footerBtn={
            <Button
              className={styles.footerBtn}
              text="OK"
              onClick={handleOkBtnClick}
              defaultStyle={true}
            />
          }
        />
      )}
    </div>
  );
}

export default TitleScreen;
