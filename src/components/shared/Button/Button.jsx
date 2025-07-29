import styles from './Button.module.css';

function Button({ className, text }) {
  return (
    <button className={`${className} ${styles.btnComponent}`}>{text}</button>
  );
}

export default Button;
