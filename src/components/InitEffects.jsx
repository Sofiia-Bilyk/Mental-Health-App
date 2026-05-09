import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useLeaves } from '../hooks/useLeaves';
import { useOverlay } from '../hooks/useOverlay';

export default function InitEffects() {
  const { state, api } = useApp();
  const { addLeaves } = useLeaves();
  const { open: openChallenge } = useOverlay('challenge');

  useEffect(() => {
    if (!state.dataReady || !api) return;

    const today = new Date().toDateString();
    const runLoginBonus = async () => {
      const claimed = await api.claimLoginBonus();
      if (claimed) {
        addLeaves(5, false);
        openChallenge();
      } else if (state.todayChallenge?.date === today) {
        // Already have today's challenge
      } else {
        openChallenge();
      }
    };
    runLoginBonus();
  }, [state.dataReady, state.todayChallenge?.date]);

  return null;
}
