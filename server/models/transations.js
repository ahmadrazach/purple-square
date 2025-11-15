//transation model use transtion schema from index.js
const mongoose = require("mongoose");
const transationSchema = mongoose.Schema(
  {
    id: { type: mongoose.Schema.Types.ObjectId },
    amount: { type: Number, required: true },
    trans_id: { type: String, required: true },
    currency: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    walletAddress: { type: String, ref: "User" },
    status: { type: String, default: "pending" },
    type: { type: String, required: true },
    twitter: { type: String, default: "" },
    month: { type: String, default: "" },
  },
  { collection: "transations" }
);

const Transations = mongoose.model("Transations", transationSchema);

module.exports = Transations;
