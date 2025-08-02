import styles from './Popup.module.css';

// returns a container for popups
function Popup({ isOpen, content }) {
  return (
    <div className={`${styles.popupContainer} ${isOpen ? styles.open : ''}`}>
      {content}
    </div>
  );
}

export default Popup;
