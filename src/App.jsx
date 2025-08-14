import { useState } from 'react';
import TitleScreen from './components/title/TitleScreen/TitleScreen';
import GameScreen from './components/game/GameScreen/GameScreen';
import DIFFICULTY from './constants/difficulty';
import defaultBestTime from './data/defaultBestTime';
import { getBestTimes } from './data/bestTimeStorage';
import './App.css';

function App() {
  const [isGame, setIsGame] = useState(false);
  const [difficulty, setDifficulty] = useState(DIFFICULTY.EASY);
  const [bestTime, setBestTime] = useState({
    ...defaultBestTime,
    ...getBestTimes(),
  });

  return (
    <main>
      {isGame ? (
        <GameScreen
          difficulty={difficulty}
          bestTime={bestTime}
          setBestTime={setBestTime}
          setIsGame={setIsGame}
        />
      ) : (
        <TitleScreen
          difficulty={difficulty}
          bestTime={bestTime}
          setBestTime={setBestTime}
          setIsGame={setIsGame}
          setDifficulty={setDifficulty}
        />
      )}
    </main>
  );
}

export default App;
