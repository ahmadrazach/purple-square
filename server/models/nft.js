const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const NFTSchema = new Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  versions: [
    {
      name: { type: String, required: true, unique: true },
      attributes: [
        {
          trait_type: String,
          value: String,
        },
      ],
    },
  ],
  attributes: { type: Array, required: true },
  userId: { type: String },
  evolveCount: { type: Number, required: true, default: 0 },
  dayCount: { type: Number, required: false, default: null },
  evolveDayCount: { type: Number, required: false, default: 0 },
  stakeStatus: { type: Boolean, required: false, default: null },
  evolveStatus: { type: Boolean, required: false, default: null },
  isStakePaused: { type: Boolean, required: false, default: false },
  burned: { type: Boolean, required: false, default: false },
  stake: { type: Object },
  evolve: { type: Object },
  loaderImageUrl: { type: String },
});

const NFT = mongoose.model("NFT", NFTSchema);

module.exports = NFT;
