import { useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const COFFEE_COST = 100;

export function useLeaves() {
  const { state, dispatch, api } = useApp();
  const toast = useToast();
  const leaves = state.leaves;

  const addLeaves = useCallback(
    async (n, withToast = true) => {
      if (api?.addLeaves) {
        await api.addLeaves(n);
        if (withToast) toast(`+${n} 🍃 leaves earned!`);
      } else {
        dispatch({ type: 'ADD_LEAVES', payload: n });
        if (withToast) toast(`+${n} 🍃 leaves earned!`);
      }
    },
    [api, dispatch, toast]
  );

  const redeemCoffee = useCallback(async () => {
    if (leaves < COFFEE_COST) {
      toast('Not enough leaves to redeem! Need 🍃 100.');
      return;
    }
    if (api?.redeemCoffee) {
      await api.redeemCoffee();
      toast('☕ Enjoy your coffee! 🍃 -100 leaves redeemed.');
    } else {
      dispatch({ type: 'REDEEM_COFFEE' });
      toast('☕ Enjoy your coffee! 🍃 -100 leaves redeemed.');
    }
  }, [leaves, api, dispatch, toast]);

  return {
    leaves,
    addLeaves,
    redeemCoffee,
    canRedeemCoffee: leaves >= COFFEE_COST,
  };
}
