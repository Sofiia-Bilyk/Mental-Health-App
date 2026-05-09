import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getCurrentTimeKey, getCurrentSeason } from '../utils';

export function useBackground() {
  const { state } = useApp();
  const { time, season } = state.bgPrefs;

  useEffect(() => {
    const timeKey = time === 'auto' ? getCurrentTimeKey() : time;
    const seasonKey = season === 'auto' ? getCurrentSeason() : season;

    document.body.classList.remove(
      't-dawn',
      't-morning',
      't-afternoon',
      't-evening',
      't-night',
      's-winter',
      's-spring',
      's-summer',
      's-fall'
    );
    document.body.classList.add('t-' + timeKey);
    if (timeKey !== 'night') document.body.classList.add('s-' + seasonKey);
  }, [time, season]);

  // Refresh every 20 min for auto mode
  useEffect(() => {
    if (time !== 'auto') return;
    const id = setInterval(() => {
      const timeKey = getCurrentTimeKey();
      const seasonKey = getCurrentSeason();
      document.body.classList.remove(
        't-dawn',
        't-morning',
        't-afternoon',
        't-evening',
        't-night',
        's-winter',
        's-spring',
        's-summer',
        's-fall'
      );
      document.body.classList.add('t-' + timeKey);
      if (timeKey !== 'night') document.body.classList.add('s-' + seasonKey);
    }, 20 * 60 * 1000);
    return () => clearInterval(id);
  }, [time]);
}
