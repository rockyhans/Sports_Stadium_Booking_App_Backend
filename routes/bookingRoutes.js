import express from "express";
import { createBooking, getSubscriptionByEmail } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", createBooking);
router.get("/search", getSubscriptionByEmail);


export default router;
