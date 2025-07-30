import styles from './Button.module.css';

function Button({ className, text, defaultStyle = false }) {
  return (
    <button
      className={`${className} ${styles.btnComponent} ${
        defaultStyle ? styles.default : ''
      }`}
    >
      {text}
    </button>
  );
}

export default Button;
