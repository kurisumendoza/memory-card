import { useEffect, useCallback, useRef } from 'react';
import { useStopwatch } from 'react-timer-hook';
import TIMER_STATES from '../../../constants/timerStates';
import { saveBestTime } from '../../../data/bestTimeStorage';

function Timer({
  difficulty,
  bestTime,
  timerState,
  setTimerState,
  setBestTime,
  setCurrentBest,
  currentBest,
}) {
  const {
    totalMilliseconds,
    milliseconds,
    seconds,
    minutes,
    start,
    pause,
    reset,
  } = useStopwatch({
    autoStart: false,
    interval: 100,
  });

  const timeRef = useRef(null);

  const compareBestTime = useCallback(() => {
    if (
      !bestTime[difficulty].ms ||
      bestTime[difficulty].ms > totalMilliseconds
    ) {
      const timeSnapshot = timeRef.current.innerText;
      setCurrentBest(timeSnapshot);
      setBestTime((b) => ({
        ...b,
        [difficulty]: {
          ms: totalMilliseconds,
          display: timeSnapshot,
        },
      }));
      saveBestTime(difficulty, totalMilliseconds, timeSnapshot);
    }
  }, [bestTime, setBestTime, setCurrentBest, difficulty, totalMilliseconds]);

  useEffect(() => {
    if (timerState === TIMER_STATES.COMPLETE) {
      pause();
      compareBestTime();
    }
    if (timerState === TIMER_STATES.START) start();
    if (timerState === TIMER_STATES.PAUSE) pause();
    if (timerState === TIMER_STATES.RESET) {
      reset(undefined, false);
      setTimerState(TIMER_STATES.INIT);
      setCurrentBest(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerState]);

  return (
    <>
      {currentBest || (
        <p ref={timeRef}>
          <span>{minutes.toString().padStart(2, '0')}</span>:
          <span>{seconds.toString().padStart(2, '0')}</span>:
          <span>{milliseconds.toString().padStart(2, '0').slice(0, 2)}</span>
        </p>
      )}
    </>
  );
}

export default Timer;
