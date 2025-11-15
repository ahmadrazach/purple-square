const cron = require("node-cron");
// const UserNFT = require("../models/user-nft-Stake");

const NFT = require("../models/nft");
const omit = require("../helper/omit");
// run after 24 hours
let job = cron.schedule("0 0 * * *", async () => {
  console.log("Running a job at", new Date().toLocaleString());
  const nftStakes = await NFT.find();
  // const nftStakes = await NFT.find({ isStakePaused: false, evolveStatus: true, dayCount: { $gt: 0 }, 
  //   evolveCount: { $or: [] }, evolveDayCount: { $gt: 0 }, evolveStatus: true
  // }); // TODO: Check later
  // stakeinfo: {
  // startTime: { type: Date, default: Date.now },
  // endTime: { type: Date, default: Date.now + 30 }, 
  // }

  nftStakes.forEach(async (nftStake) => {
    if (nftStake.dayCount == null && nftStake.evolveDayCount == null) {
      return;
    }

    if (nftStake.dayCount > 0 && nftStake.isStakePaused === false) {
      nftStake.dayCount = nftStake.dayCount - 1;
      if (nftStake.dayCount === 0) {
        nftStake.isStakePaused = true;
      }
      await NFT.findOneAndUpdate(
        { id: nftStake.id },
        { ...omit(nftStake._doc, ["_id", "__v", "id"]) }
      );
      return;
    }
    // if (nftStake.dayCount <= 0) {
    //   nftStake.dayCount = 0;
    //   await NFT.findOneAndUpdate({ nftId: nftStake.nftId }, nftStake);
    // }

    // if (nftStake.dayCount > 0 && nftStake.evolveStatus === false) {
    //   nftStake.stakeStatus = true;
    //   await NFT.findOneAndUpdate({ nftId: nftStake.nftId }, nftStake);
    // }

    if (
      nftStake.evolveCount > 0 &&
      nftStake.evolveCount <= 3 &&
      nftStake.evolveDayCount > 0 &&
      nftStake.evolveStatus === true
    ) {
      nftStake.evolveDayCount = nftStake.evolveDayCount - 1;
      if (nftStake.evolveDayCount === 0) {
        // if (nftStake.stakeStatus === false) {
          nftStake.stakeStatus = null;
        // }
        nftStake.evolveStatus = null;
        nftStake.dayCount = null;
        nftStake.evolveDayCount = null;
      }

      // nftStake.evolveStatus = false;

      // nftStake.evolveCount = nftStake.evolveCount + 1;
      // nftStake.dayCount = 30;
      return await NFT.findOneAndUpdate(
        { id: nftStake.id },
        { ...omit(nftStake._doc, ["_id", "__v", "id"]) }
      );

      // await NFT.findOneAndUpdate(
      //     { id: nftStake.nftId },
      //     { evolveCount: userEvolveData.evolveCount },
      // );
    }
    if (nftStake.evolveCount > 3) {
      await NFT.findOneAndUpdate({ id: nftStake.id }, { evolveCount: 3 });
    }

    await NFT.findOneAndUpdate(
      { id: nftStake.id },
      { ...omit(nftStake._doc, ["_id", "__v", "id"]) }
    );
  });
}); 

module.exports = job;
