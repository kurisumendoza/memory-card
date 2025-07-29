import styles from './WindowTitle.module.css';

function WindowTitle({ className, title }) {
  return (
    <div className={className}>
      <div className={styles.windowIcon}></div>
      <p>{title}</p>
    </div>
  );
}

export default WindowTitle;
