const express = require("express");
const {
  addNFTStake,
  getNFTStake,
  nftEvolve,
  unstakeNFT,
  dayCountZero,
  downloadGif,
  burnNFT
} = require("../controller/nftController");

const nftRoute = express.Router();

nftRoute.post("/addNFTStake", addNFTStake);
nftRoute.post("/getNFTStake", getNFTStake);
nftRoute.post("/evolve", nftEvolve);
nftRoute.post("/unstake", unstakeNFT);
nftRoute.post("/daycountzero", dayCountZero);
nftRoute.post("/downloadgif",downloadGif );
nftRoute.post("/burn", burnNFT); // Add this line



module.exports = nftRoute;
