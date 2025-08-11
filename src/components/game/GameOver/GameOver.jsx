import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import styles from './GameOver.module.css';

function GameOver({ setIsOpen, setIsGame }) {
  const confirmRetry = (isRetrying = true) => {
    isRetrying ? setIsOpen(false) : setIsGame(false);
  };

  return (
    <>
      <Window
        title="Game Over"
        content={
          <p className={styles.message}>
            You hit a monster twice!
            <br />
            Do you want to try again?
          </p>
        }
        footerBtn={
          <>
            <Button
              className={styles.footerBtn}
              text="OK"
              onClick={confirmRetry}
              defaultStyle={true}
            />
            <Button
              className={styles.footerBtn}
              text="quit"
              onClick={() => confirmRetry(false)}
              defaultStyle={true}
            />
          </>
        }
      />
    </>
  );
}

export default GameOver;
