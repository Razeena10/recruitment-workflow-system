const mongoose = require("mongoose");

const VendorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: {
    type: String,
    enum: ["Computer Skills", "Business Skills", "Logic Skills"],
    required: true
  },
  email: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  rating: { type: Number, min: 0, max: 5, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Vendor", VendorSchema);
