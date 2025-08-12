import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import styles from './Error.module.css';

function Error({ setIsGame }) {
  return (
    <>
      <Window
        title="message"
        content={
          <p className={styles.message}>
            Disconnected from Server.
            <br />
            Check your internet connection and reload the page.
          </p>
        }
        footerBtn={
          <Button
            className={styles.footerBtn}
            text="exit"
            onClick={() => setIsGame(false)}
            defaultStyle={true}
          />
        }
      />
    </>
  );
}

export default Error;
