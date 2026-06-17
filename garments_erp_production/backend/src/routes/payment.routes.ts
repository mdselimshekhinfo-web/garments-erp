import { Router } from "express";
import { getPayments, addPayment } from "../controllers/payment.controller";

const router = Router();

router.get("/", getPayments);
router.post("/", addPayment);

export default router;
