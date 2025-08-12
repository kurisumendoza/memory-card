import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import TIMER_STATES from '../../../constants/timerStates';
import styles from './Victory.module.css';

function Victory({ setIsOpen, setIsGame, setGameData, setTimerState }) {
  const confirmReplay = (isReplaying = true) => {
    if (isReplaying) {
      setIsOpen(false);
      setTimerState(TIMER_STATES.RESET);
      setGameData((g) => ({ ...g, count: 0 }));
    } else setIsGame(false);
  };

  return (
    <>
      <Window
        title="Victory!"
        content={
          <p className={styles.message}>
            Congratulations! You cleared the game.
            <br />
            Do you want to play again?
          </p>
        }
        footerBtn={
          <>
            <Button
              className={styles.footerBtn}
              text="OK"
              onClick={confirmReplay}
              defaultStyle={true}
            />
            <Button
              className={styles.footerBtn}
              text="quit"
              onClick={() => confirmReplay(false)}
              defaultStyle={true}
            />
          </>
        }
      />
    </>
  );
}

export default Victory;
