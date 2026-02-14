import Subscription from "../models/Subscription.js";

export const createSubscription = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email address." });
    }

    const exists = await Subscription.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already subscribed." });
    }

    const subscription = new Subscription({ email });
    await subscription.save();

    res.status(201).json({ message: "Subscribed successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
