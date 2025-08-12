import { useState } from 'react';
import TitleScreen from './components/title/TitleScreen/TitleScreen';
import GameScreen from './components/game/GameScreen/GameScreen';
import DIFFICULTY from './constants/difficulty';
import bestTimeData from './data/bestTimeData';
import './App.css';

function App() {
  const [isGame, setIsGame] = useState(false);
  const [difficulty, setDifficulty] = useState(DIFFICULTY.EASY);
  const [bestTime, setBestTime] = useState(bestTimeData);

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
          setIsGame={setIsGame}
          setDifficulty={setDifficulty}
        />
      )}
    </main>
  );
}

export default App;
