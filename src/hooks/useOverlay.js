import { useCallback } from 'react';
import { useApp } from '../context/AppContext';

export function useOverlay(overlayId) {
  const { state, dispatch } = useApp();
  const isOpen = !!state.openOverlays[overlayId];

  const open = useCallback(() => {
    dispatch({ type: 'OPEN_OVERLAY', payload: overlayId });
  }, [dispatch, overlayId]);

  const close = useCallback(() => {
    dispatch({ type: 'CLOSE_OVERLAY', payload: overlayId });
  }, [dispatch, overlayId]);

  return { isOpen, open, close };
}
