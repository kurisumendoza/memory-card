const STORAGE_KEY = 'bestTimeStorage';

const getBestTimes = () =>
  JSON.parse(localStorage.getItem(STORAGE_KEY) || null);

const saveBestTime = (difficulty, ms, display) => {
  const bestTimes = getBestTimes() || {};
  bestTimes[difficulty] = { ms, display };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bestTimes));
};

const resetBestTime = () => localStorage.removeItem(STORAGE_KEY);

export { getBestTimes, saveBestTime, resetBestTime };
