import WindowTitle from './WindowTitle';
import styles from './Window.module.css';

function Window({ title, content }) {
  return (
    <>
      <div className={styles.windowContainer}>
        <WindowTitle className={styles.windowTitle} title={title} />
        <div className={styles.windowContentContainer}>{content}</div>
        <div className={styles.windowFooter}></div>
      </div>
    </>
  );
}

export default Window; // Serves as the container of popups and options
