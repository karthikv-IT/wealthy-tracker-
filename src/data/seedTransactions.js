// Seed transactions so a first-time visitor sees a populated, believable dashboard
// instead of an empty state. All amounts are in the default currency (INR).
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

export const SEED_TRANSACTIONS = [
  { id: 's1', title: 'Monthly Salary', amount: 68000, type: 'income', categoryId: 'cat-income', date: daysAgo(4), time: '10:00', paymentMethod: 'Net Banking', note: 'July salary credit', tags: ['salary'], recurring: true, createdAt: daysAgo(4) },
  { id: 's2', title: 'Freelance Project Payout', amount: 12500, type: 'income', categoryId: 'cat-income', date: daysAgo(9), time: '14:30', paymentMethod: 'UPI', note: 'Landing page project', tags: ['freelance'], recurring: false, createdAt: daysAgo(9) },
  { id: 's3', title: 'Swiggy — Dinner', amount: 480, type: 'expense', categoryId: 'cat-food', date: daysAgo(1), time: '20:15', paymentMethod: 'UPI', note: '', tags: ['dinner'], recurring: false, createdAt: daysAgo(1) },
  { id: 's4', title: 'Zomato — Lunch', amount: 320, type: 'expense', categoryId: 'cat-food', date: daysAgo(2), time: '13:05', paymentMethod: 'Credit Card', note: '', tags: [], recurring: false, createdAt: daysAgo(2) },
  { id: 's5', title: 'Myntra Order', amount: 2199, type: 'expense', categoryId: 'cat-shopping', date: daysAgo(3), time: '18:40', paymentMethod: 'Credit Card', note: 'New hoodie', tags: ['clothes'], recurring: false, createdAt: daysAgo(3) },
  { id: 's6', title: 'Ola Cab', amount: 210, type: 'expense', categoryId: 'cat-transport', date: daysAgo(1), time: '09:10', paymentMethod: 'UPI', note: 'Office commute', tags: [], recurring: false, createdAt: daysAgo(1) },
  { id: 's7', title: 'Electricity Bill', amount: 1850, type: 'expense', categoryId: 'cat-bills', date: daysAgo(6), time: '11:00', paymentMethod: 'Net Banking', note: '', tags: ['utility'], recurring: true, createdAt: daysAgo(6) },
  { id: 's8', title: 'Gym Membership', amount: 1500, type: 'expense', categoryId: 'cat-health', date: daysAgo(10), time: '08:00', paymentMethod: 'Debit Card', note: 'Monthly plan', tags: ['fitness'], recurring: true, createdAt: daysAgo(10) },
  { id: 's9', title: 'Netflix Subscription', amount: 649, type: 'expense', categoryId: 'cat-entertainment', date: daysAgo(12), time: '00:05', paymentMethod: 'Credit Card', note: '', tags: ['subscription'], recurring: true, createdAt: daysAgo(12) },
  { id: 's10', title: 'Weekend Trip — Pondicherry', amount: 6200, type: 'expense', categoryId: 'cat-travel', date: daysAgo(15), time: '07:30', paymentMethod: 'UPI', note: 'Bus + stay', tags: ['trip'], recurring: false, createdAt: daysAgo(15) },
  { id: 's11', title: 'Udemy Course', amount: 499, type: 'expense', categoryId: 'cat-education', date: daysAgo(18), time: '21:00', paymentMethod: 'Credit Card', note: 'React advanced patterns', tags: ['learning'], recurring: false, createdAt: daysAgo(18) },
  { id: 's12', title: 'Coffee with Friends', amount: 260, type: 'expense', categoryId: 'cat-food', date: daysAgo(5), time: '17:20', paymentMethod: 'Cash', note: '', tags: [], recurring: false, createdAt: daysAgo(5) },
  { id: 's13', title: 'Mobile Recharge', amount: 399, type: 'expense', categoryId: 'cat-bills', date: daysAgo(20), time: '12:00', paymentMethod: 'UPI', note: '', tags: [], recurring: true, createdAt: daysAgo(20) },
  { id: 's14', title: 'Bookstore Haul', amount: 890, type: 'expense', categoryId: 'cat-other', date: daysAgo(22), time: '16:45', paymentMethod: 'Debit Card', note: '', tags: ['books'], recurring: false, createdAt: daysAgo(22) },
  { id: 's15', title: 'Stock Dividend', amount: 1450, type: 'income', categoryId: 'cat-income', date: daysAgo(25), time: '10:00', paymentMethod: 'Net Banking', note: '', tags: ['investment'], recurring: false, createdAt: daysAgo(25) },
];
