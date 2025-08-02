import styles from './QuitGame.module.css';
import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';

function QuitGame({ setIsOpen, setIsGame }) {
  const confirmQuit = (isQuitting = true) => {
    isQuitting ? setIsGame(false) : setIsOpen(false);
  };

  return (
    <>
      <Window
        title="Quit Game"
        content={
          <p className={styles.message}>Are you sure you want to quit?</p>
        }
        footerBtn={
          <>
            <Button
              className={styles.footerBtn}
              text="OK"
              onClick={confirmQuit}
              defaultStyle={true}
            />
            <Button
              className={styles.footerBtn}
              text="cancel"
              onClick={() => confirmQuit(false)}
              defaultStyle={true}
            />
          </>
        }
      />
    </>
  );
}

export default QuitGame;
