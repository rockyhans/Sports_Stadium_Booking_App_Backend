import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      sportType,
      location,
      date,
      timeSlot,
      players,
      notes,
    } = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !sportType ||
      !location ||
      !date ||
      !timeSlot ||
      !players
    ) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled." });
    }

    const conflict = await Booking.findOne({ date, timeSlot, location });
    if (conflict) {
      return res.status(400).json({ message: "This slot is already booked." });
    }

    const booking = new Booking({
      name,
      email,
      phone,
      sportType,
      location,
      date,
      timeSlot,
      players,
      notes,
    });

    await booking.save();
    res.status(201).json({ message: "Booking created successfully!", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getSubscriptionByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const subscriptions = await Booking.find({ email });

    return res.status(200).json({ subscriptions });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};