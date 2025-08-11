import GameOver from '../GameOver/GameOver';
import styles from './GameCard.module.css';

function GameCard({
  name = 'Empty',
  sprite,
  monstersRef,
  setGameData,
  setIsOpen,
  setIsGame,
  setPopupContent,
  isEmpty = false,
}) {
  const emptyCard = <div className={styles.emptyCard}>✕</div>;
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

  const openGameOverPopup = () => {
    setIsOpen(true);
    setPopupContent(<GameOver setIsOpen={setIsOpen} setIsGame={setIsGame} />);
  };

  const handleClick = () => {
    if (monstersRef.current.has(formattedName)) {
      setGameData((g) => ({ ...g, score: 0, tries: g.tries + 1 }));
      monstersRef.current.clear();
      openGameOverPopup();
    } else {
      monstersRef.current.add(formattedName);
      setGameData((g) => ({ ...g, score: g.score + 1, kills: g.kills + 1 }));
    }

    console.log(monstersRef.current);
  };

  return (
    <div className={styles.card} onClick={handleClick}>
      <div
        className={`${styles.spriteContainer} ${isEmpty ? styles.empty : ''}`}
      >
        {!isEmpty ? sprite : emptyCard}
      </div>
      <p>{formattedName}</p>
    </div>
  );
}

export default GameCard;
