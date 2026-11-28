const mongoose = require("mongoose");
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    durationMonths: { type: Number, default: 1, min: 1 },
    features: [{ type: String, trim: true }],
    description: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    popular: { type: Boolean, default: false },
  },
  { timestamps: true },
);
module.exports = mongoose.model("Membership", schema);
