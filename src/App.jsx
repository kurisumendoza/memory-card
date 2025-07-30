import { useState } from 'react';
import TitleScreen from './components/title/TitleScreen/TitleScreen';
import GameScreen from './components/game/GameScreen/GameScreen';
import './App.css';

function App() {
  const [isGame, setIsGame] = useState(false);

  return (
    <main>
      {isGame ? <GameScreen /> : <TitleScreen setIsGame={setIsGame} />}
    </main>
  );
}

export default App;
