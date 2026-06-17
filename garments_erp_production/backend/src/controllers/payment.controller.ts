let payments: any[] = [];

export const getPayments = (req, res) => {
  res.json(payments);
};

export const addPayment = (req, res) => {
  const { workerId, amount, type } = req.body;

  if (!workerId || !amount || !type) {
    return res.status(400).json({ message: "Invalid data" });
  }

  const newPayment = {
    id: Date.now(),
    workerId,
    amount,
    type,
  };

  payments.push(newPayment);

  res.json(newPayment);
};
