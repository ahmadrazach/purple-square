const mongoose = require("mongoose");
const Schema = mongoose.Schema; 

const UserNFTSchema = new Schema({
    dayCount: { type: Number, required: false },
    stackStatus: { type: Boolean, required: false },
    evolveStatus: { type: Boolean, required:false },
    userId: { type: String, required: true },
    nftId: { type: String, required: true },
    evolveCount: { type: Number, required: true },
    updatedAt: { type: Date, required: false },
});

const UserNFT = mongoose.model("UserNFT", UserNFTSchema);

module.exports = UserNFT;
