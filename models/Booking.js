import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    sportType: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    players: { type: Number, required: true, min: 1 },
    notes: { type: String, default: "" },
    addedOn: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export default mongoose.model("Booking", bookingSchema);
