import { useState } from 'react';
import TitleScreen from './components/title/TitleScreen/TitleScreen';
import GameScreen from './components/game/GameScreen/GameScreen';
import DIFFICULTY from './constants/difficulty';
import './App.css';

function App() {
  const [isGame, setIsGame] = useState(false);
  const [difficulty, setDifficulty] = useState(DIFFICULTY.EASY);

  return (
    <main>
      {isGame ? (
        <GameScreen difficulty={difficulty} setIsGame={setIsGame} />
      ) : (
        <TitleScreen
          setIsGame={setIsGame}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
        />
      )}
    </main>
  );
}

export default App;
