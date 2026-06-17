export const calculateSummary = (payments: any[]) => {
  return payments.reduce(
    (acc, p) => {
      acc.total += p.amount;
      if (p.type === "weekly") acc.weekly += p.amount;
      if (p.type === "monthly") acc.monthly += p.amount;
      if (p.type === "extra") acc.extra += p.amount;
      return acc;
    },
    { total: 0, weekly: 0, monthly: 0, extra: 0 }
  );
};
