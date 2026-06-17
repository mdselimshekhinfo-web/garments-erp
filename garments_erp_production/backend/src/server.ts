import express from "express";
import cors from "cors";
import paymentRoutes from "./routes/payment.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/payments", paymentRoutes);

app.listen(5000, () => console.log("Server running"));
