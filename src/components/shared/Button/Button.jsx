import styles from './Button.module.css';

function Button({ className, text, onClick, defaultStyle = false }) {
  return (
    <button
      className={`${className} ${styles.btnComponent} ${
        defaultStyle ? styles.default : ''
      }`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
