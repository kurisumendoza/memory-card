import { useEffect, useCallback } from 'react';
import { useStopwatch } from 'react-timer-hook';
import TIMER_STATES from '../../../constants/timerStates';

function Timer({
  difficulty,
  bestTime,
  timerState,
  setTimerState,
  setBestTime,
}) {
  const { totalMilliseconds, milliseconds, seconds, minutes, pause, reset } =
    useStopwatch({
      autoStart: false,
      interval: 100,
    });

  const formattedTime = useCallback(() => {
    return (
      <p>
        <span>{minutes.toString().padStart(2, '0')}</span>:
        <span>{seconds.toString().padStart(2, '0')}</span>:
        <span>{milliseconds.toString().padStart(2, '0').slice(0, 2)}</span>
      </p>
    );
  }, [milliseconds, seconds, minutes]);

  const compareBestTime = useCallback(() => {
    if (
      !bestTime[difficulty].ms ||
      bestTime[difficulty].ms > totalMilliseconds
    ) {
      setBestTime((b) => ({
        ...b,
        [difficulty]: {
          ms: totalMilliseconds,
          display: formattedTime(),
        },
      }));
    }
  }, [bestTime, setBestTime, difficulty, totalMilliseconds, formattedTime]);

  useEffect(() => {
    if (timerState === TIMER_STATES.COMPLETE) {
      pause();
      compareBestTime();
    }
    if (timerState === TIMER_STATES.PAUSE) pause();
    if (timerState === TIMER_STATES.RESET) {
      reset();
      setTimerState(TIMER_STATES.INIT);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerState]);

  return <>{formattedTime()}</>;
}

export default Timer;
