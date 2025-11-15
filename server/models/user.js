const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    // owner: { type: String, default: "" },
    walletAddress: { type: String, required: true },
    boostDate: { type: Date },
    joinDate: { type: Date, required: true },
    lastPerchasDate: { type: Date },
    nftHold: { type: String, default: 0 },
    evolveDate: {
      type: Date,
    },
    twitter: { type: String },
    nftCollection: { type: Array, default: [] },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", UserSchema);
module.exports = User;
