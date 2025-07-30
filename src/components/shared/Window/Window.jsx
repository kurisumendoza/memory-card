import WindowTitle from './WindowTitle';
import Button from '../Button/Button';
import styles from './Window.module.css';

function Window({ title, content, footerBtn }) {
  return (
    <>
      <div className={styles.windowContainer}>
        <WindowTitle className={styles.windowTitle} title={title} />
        <div className={styles.windowContentContainer}>{content}</div>
        <div className={styles.windowFooter}>{footerBtn}</div>
      </div>
    </>
  );
}

export default Window; // Serves as the container of popups and options
