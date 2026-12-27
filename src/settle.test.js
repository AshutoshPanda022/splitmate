import { describe, it, expect } from 'vitest';
import { calculateBalances, settleUp } from './settle';

describe('calculateBalances', () => {
  it('gives the payer credit and splits the cost equally', () => {
    const balances = calculateBalances(
      ['Ravi', 'Asha', 'Neel'],
      [{ amount: 300, paidBy: 'Ravi', splitAmong: ['Ravi', 'Asha', 'Neel'] }],
    );
    expect(balances).toEqual({ Ravi: 200, Asha: -100, Neel: -100 });
  });

  it('only charges the people in the split', () => {
    const balances = calculateBalances(
      ['Ravi', 'Asha', 'Neel'],
      [{ amount: 100, paidBy: 'Asha', splitAmong: ['Ravi', 'Asha'] }],
    );
    expect(balances).toEqual({ Ravi: -50, Asha: 50, Neel: 0 });
  });

  it('always adds up to zero', () => {
    const balances = calculateBalances(
      ['A', 'B', 'C'],
      [
        { amount: 100, paidBy: 'A', splitAmong: ['A', 'B', 'C'] },
        { amount: 50, paidBy: 'B', splitAmong: ['A', 'C'] },
      ],
    );
    const total = Object.values(balances).reduce((s, v) => s + v, 0);
    expect(Math.abs(total)).toBeLessThan(0.05);
  });
});

describe('settleUp', () => {
  it('suggests who pays whom', () => {
    expect(settleUp({ Ravi: 200, Asha: -100, Neel: -100 })).toEqual([
      { from: 'Asha', to: 'Ravi', amount: 100 },
      { from: 'Neel', to: 'Ravi', amount: 100 },
    ]);
  });

  it('returns nothing when everyone is even', () => {
    expect(settleUp({ A: 0, B: 0 })).toEqual([]);
  });
});
