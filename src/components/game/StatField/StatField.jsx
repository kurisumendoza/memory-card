import styles from './StatField.module.css';

function StatField({ stat, value }) {
  return (
    <>
      <div className={styles.statContainer}>
        <span className={styles.stat}>{stat}</span>
        <span className={styles.value}>{value}</span>
      </div>
    </>
  );
}

export default StatField;
