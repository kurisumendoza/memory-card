import Window from '../../shared/Window/Window';
import Button from '../../shared/Button/Button';
import styles from './HowToPlay.module.css';

function HowToPlay({ setActiveWindow }) {
  return (
    <>
      <Window
        title="How to Play"
        content={
          <ul className={styles.ruleset}>
            <li>Click or tap a monster card to start.</li>
            <li>The cards will shuffle after each pick.</li>
            <li>Don't click the same monster twice, or it's game over.</li>
            <li>Click each monster once to win the game.</li>
          </ul>
        }
        footerBtn={
          <Button
            text="back"
            onClick={() => setActiveWindow()}
            defaultStyle={true}
          />
        }
      />
    </>
  );
}

export default HowToPlay;
