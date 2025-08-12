import styles from './LoadingScreen.module.css';

function LoadingScreen() {
  return (
    <>
      <div className={styles.loaderContainer}>
        <div className={styles.loader}></div>
      </div>
    </>
  );
}

export default LoadingScreen;
