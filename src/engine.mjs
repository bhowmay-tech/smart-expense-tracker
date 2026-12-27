const RULES = {
  Food: ['coffee','cafe','pizza','lunch','dinner','swiggy','zomato','restaurant','groceries','tea','snack'],
  Transport: ['uber','ola','fuel','petrol','metro','train','flight','cab','parking','toll'],
  Tech: ['hosting','vercel','openai','cloud','domain','software','laptop','keyboard','subscription','api'],
  Shopping: ['amazon','shirt','shoes','watch','jacket','store','mall'],
  Bills: ['rent','electric','internet','wifi','phone','water','utility'],
};
export function classifyExpense(title) {
  const lower = String(title || '').toLowerCase();
  for (const [cat, words] of Object.entries(RULES)) if (words.some((w) => lower.includes(w))) return cat;
  return 'Other';
}
export function summarize(items, budget = 15000, dayOfMonth = 15) {
  const byCategory = {};
  let total = 0;
  for (const it of items) {
    const amt = Number(it.amount) || 0;
    total += amt;
    byCategory[it.category] = (byCategory[it.category] || 0) + amt;
  }
  const burnPerDay = total / Math.max(1, dayOfMonth);
  const projectedMonth = Math.round(burnPerDay * 30);
  return {
    total: Math.round(total),
    budget,
    remaining: Math.round(budget - total),
    utilizationPct: Number(((total / Math.max(1, budget)) * 100).toFixed(1)),
    projectedMonth,
    alert: projectedMonth > budget ? 'Projected to exceed monthly budget' : 'On track within budget',
    byCategory,
    count: items.length,
  };
}
export const SEED = [
  { id: 1, title: 'Vercel Pro Hosting', amount: 1650, category: 'Tech', date: '2026-12-03' },
  { id: 2, title: 'Hyderabad Metro Pass', amount: 850, category: 'Transport', date: '2026-12-05' },
  { id: 3, title: 'Zomato Lunch & Coffee', amount: 1420, category: 'Food', date: '2026-12-08' },
  { id: 4, title: 'Fiber WiFi Bill', amount: 999, category: 'Bills', date: '2026-12-10' },
  { id: 5, title: 'Fuel Refill', amount: 2400, category: 'Transport', date: '2026-12-14' },
];