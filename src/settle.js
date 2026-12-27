// All the money logic lives in this one file, with no React in it,
// so it is easy to read and easy to test.

/**
 * How much each person is up or down overall.
 * Positive = others owe them. Negative = they owe others.
 *
 * Example: Ravi pays 300 for dinner shared by Ravi, Asha and Neel.
 * Each share is 100, so Ravi is +200, Asha -100, Neel -100.
 */
export function calculateBalances(people, expenses) {
  const balances = {};
  people.forEach((person) => (balances[person] = 0));

  expenses.forEach((expense) => {
    const share = expense.amount / expense.splitAmong.length;
    balances[expense.paidBy] += expense.amount; // the payer gets credit for the full amount
    expense.splitAmong.forEach((person) => {
      balances[person] -= share; // everyone in the split owes their share
    });
  });

  // Round to paise so 0.1 + 0.2 style errors never show up.
  Object.keys(balances).forEach((p) => (balances[p] = Math.round(balances[p] * 100) / 100));
  return balances;
}

/**
 * Turns balances into a short list of payments: "Asha pays Ravi ₹100".
 * Simple greedy idea: the person who owes the most pays the person
 * who is owed the most, as much as possible, then repeat.
 */
export function settleUp(balances) {
  const debtors = []; // people who owe money
  const creditors = []; // people who should get money

  Object.entries(balances).forEach(([person, amount]) => {
    if (amount < -0.009) debtors.push({ person, amount: -amount });
    if (amount > 0.009) creditors.push({ person, amount });
  });

  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const payments = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].amount, creditors[j].amount);
    payments.push({ from: debtors[i].person, to: creditors[j].person, amount: Math.round(pay * 100) / 100 });

    debtors[i].amount -= pay;
    creditors[j].amount -= pay;
    if (debtors[i].amount < 0.01) i++;
    if (creditors[j].amount < 0.01) j++;
  }
  return payments;
}

export const formatRupees = (n) =>
  '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
