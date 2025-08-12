import { useEffect } from 'react';
import { useStopwatch } from 'react-timer-hook';
import TIMER_STATES from '../../../constants/timerStates';

function Timer({ timerState, setTimerState }) {
  // totalSeconds will be used later for saving best time
  // has start, pause, and reset methods
  const { totalSeconds, milliseconds, seconds, minutes, pause, reset } =
    useStopwatch({
      autoStart: true,
      interval: 100,
    });

  useEffect(() => {
    if (timerState === TIMER_STATES.PAUSE) pause();
    if (timerState === TIMER_STATES.RESET) {
      reset();
      setTimerState(TIMER_STATES.INIT);
    }
  }, [timerState, setTimerState, pause, reset]);

  return (
    <>
      <p>
        <span>{minutes.toString().padStart(2, '0')}</span>:
        <span>{seconds.toString().padStart(2, '0')}</span>:
        <span>{milliseconds.toString().padStart(2, '0').slice(0, 2)}</span>
      </p>
    </>
  );
}

export default Timer;
