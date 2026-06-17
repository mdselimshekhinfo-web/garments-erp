import React, { useMemo } from "react";
import { usePayments } from "./hooks/usePayments";
import { calculateSummary } from "./utils/calculation";

export default function App() {
  const { payments } = usePayments();

  const summary = useMemo(() => calculateSummary(payments), [payments]);

  return (
    <div>
      <h1>Garments ERP</h1>
      <p>Total: {summary.total}</p>
    </div>
  );
}
