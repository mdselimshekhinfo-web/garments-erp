import { API_URL } from "./api";

export const PaymentService = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/payments`);
    return res.json();
  },

  add: async (data: any) => {
    const res = await fetch(`${API_URL}/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
};
