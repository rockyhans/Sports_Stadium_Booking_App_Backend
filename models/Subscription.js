import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, trim: true },
    addedOn: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export default mongoose.model("Subscription", subscriptionSchema);
