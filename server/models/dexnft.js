const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const DexNftSchema= new Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  attributes: [{ 
        trait_type: String, 
        value: String 
    }],

});
const DexNFT = mongoose.model("Dexnft", DexNftSchema);

module.exports = DexNFT;


  