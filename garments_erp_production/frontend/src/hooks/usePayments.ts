import { useEffect, useState } from "react";
import { PaymentService } from "../services/paymentService";

export const usePayments = () => {
  const [payments, setPayments] = useState([]);

  const load = async () => {
    const data = await PaymentService.getAll();
    setPayments(data);
  };

  useEffect(() => {
    load();
  }, []);

  return { payments, reload: load };
};
