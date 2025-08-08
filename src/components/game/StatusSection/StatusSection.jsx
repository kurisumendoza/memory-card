import StatField from '../StatField/StatField';
import Button from '../../shared/Button/Button';
import Timer from '../Timer/Timer';
import styles from './StatusSection.module.css';
import logo from '../../../assets/title-stylized.png';
import image from '../../../assets/poring-family.png';

function StatusSection({ difficulty, setIsOpen }) {
  return (
    <>
      <img className={styles.gameLogo} src={logo} alt="" />
      <div className={styles.statContainer}>
        <div className={styles.statusDetails}>
          <StatField stat="TIME" value={<Timer />} />
          <StatField stat="BEST" value="00:04:59" />
          <StatField stat="DIFF." value={difficulty} />
          <StatField stat="SCORE" value="5" />
          <StatField stat="TRIES" value="1" />
          <StatField stat="KILLS" value="0" />
        </div>
        <Button
          className={styles.quitBtn}
          text="Quit Game"
          onClick={() => setIsOpen(true)}
          defaultStyle={true}
        />
      </div>
      <img className={styles.imageDecor} src={image} alt="" />
    </>
  );
}

export default StatusSection;
