import { useStopwatch } from 'react-timer-hook';

function Timer() {
  // totalSeconds will be used later for saving best time
  // has start, pause, and reset methods
  const { totalSeconds, milliseconds, seconds, minutes } = useStopwatch({
    autoStart: true,
    interval: 100,
  });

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
