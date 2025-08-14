import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import { resetBestTime } from '../../../data/bestTimeStorage';
import defaultBestTime from '../../../data/defaultBestTime';
import styles from './Reset.module.css';

function Reset({ setBestTime, setActiveWindow, setIsResetting }) {
  const handleReset = () => {
    resetBestTime();
    setBestTime(defaultBestTime);
    setActiveWindow();
  };

  return (
    <>
      <Window
        title="Reset?"
        content={<p className={styles.message}>Reset best time records?</p>}
        footerBtn={
          <>
            <Button text="yes" onClick={handleReset} defaultStyle={true} />
            <Button
              text="no"
              onClick={() => setIsResetting(false)}
              defaultStyle={true}
            />
          </>
        }
      />
    </>
  );
}

export default Reset;
