const signedURL = require("../helper/signedURL");
const NFT = require("../models/nft");
const axios = require("axios");

function resolveNFTImage(nft = {}) {
  let folder = "";
  if (nft._doc.evolveCount === 1) {
    folder = "images/";
  } else if (nft._doc.evolveCount === 2) {
    folder = "images-v2/";
  } else if (nft._doc.evolveCount === 3) {
    folder = "images-v3/";
  }
  return {
    ...nft._doc,
    image: nft._doc.evolveCount
      ? signedURL(
          `${process.env.CLOUD_FRONT_URL}${folder}${
            nft._doc.evolveCount === 3 ? "standalone/" : ""
          }${nft.id}.webp`
        )
      : signedURL(`${process.env.CLOUD_FRONT_URL}627EEA.png`),
    loaderImageUrl: nft._doc.evolveCount
      ? signedURL(
          `${process.env.CLOUD_FRONT_URL}${folder}allbody/${nft.id}.webp`
        )
      : signedURL(`${process.env.CLOUD_FRONT_URL}627EEA.png`),
  };
}


const addNFTStake = async (req, res) => {
  const { nftId, userId } = req.body;

  try {
    const nft = {};
    nft.stakeStatus = true;
    nft.evolveStatus = false;
    nft.dayCount = 30;
    // nft.userId = userId;
    nft.isStakePaused = false;
    nft.stake = {
      stakeTime: new Date().getTime(),
      paused: false,
      pausedTime: null,
    };

    const updatedUserEvolveData = await NFT.findOneAndUpdate(
      { id: nftId },
      { ...nft },
      { new: true } // This option returns the updated document
    );

    res.status(200).json({
      message: "NFT Stake created",
      data: resolveNFTImage(updatedUserEvolveData),
      statusCode: 200,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getNFTStake = async (req, res) => {
  const userid = req.body.userid;

  const nftStake = await NFT.find({ userId: userid });
  return res.status(200).json(nftStake);
};

const nftEvolve = async (req, res) => {
  const { nftId, userId } = req.body;

  try {
    // const userEvolveData = await NFT.findOne({ id: nftId });
    const nft = await NFT.findOne({ id: nftId });
    // console.log("nftEvolve->nft : ",nft)
    if (!nft) {
      return res
        .status(404)
        .json({ message: "NFT not found", statusCode: 404 });
    }
    if (nft.evolveCount >= 3) {
      // Assuming 3 is the max evolve count
      return res
        .status(400)
        .json({ message: "Maximum evolution reached", statusCode: 400 });
    }
    nft.evolve = {
      evolveTime: new Date().getTime(),
      evolveCount: (nft?.evolve?.evolveCount ?? 0) + 1,
    };

    if (nft.stakeStatus == true) {
      console.log("nftEvolve->nft :",nft)
      nft.dayCount = 0;
      nft.name = nft.versions[nft.evolveCount].name;
      nft.attributes = nft.versions[nft.evolveCount].attributes;
      nft.evolveDayCount = 30;
      nft.evolveCount += 1;
      nft.evolveStatus = true;
      nft.stakeStatus = true;
      // nft.userId = userId;
      nft.updatedAt = new Date();
    } else {
      nft.nftId = nftId;
      nft.stakeStatus = false;
      nft.evolveStatus = true;
      nft.evolveDayCount = 30;
      // nft.userId = userId;
      nft.evolveCount += 1;
      nft.dayCount = 0;
    }

    const updatedUserEvolveData = await NFT.findOneAndUpdate(
      { id: nftId },
      nft,
      { new: true } // This option returns the updated document
    );

    let config = {
      method: "post",
      url: `https://api.opensea.io/api/v2/chain/ethereum/contract/${process.env.CONTRACT_ADDRESS}/nfts/${nftId}/refresh`,
      headers: {
        "x-api-key": process.env.OPENSEA_API_KEY,
      },
    };

    try {
      const response = await axios.request(config);
      console.log("OpenSea API response:", response.data);
    } catch (openseaError) {
      console.error("Error calling OpenSea API:", openseaError.response ? openseaError.response.data : openseaError.message);
      return res.status(500).json({ message: "Error updating NFT on OpenSea", error: openseaError.message });
    }
    res.status(200).json({
      message: "NFT Evolved successfully",
      data: resolveNFTImage(updatedUserEvolveData),
      statusCode: 200,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

const unstakeNFT = async (req, res) => {
  const { nftId } = req.body;
  try {
    const nft = await NFT.findOne({ id: nftId });
    nft.stake = {
      stakeTime: null,
      paused: false,
      pausedTime: null,
    };

    if (nft.evolveStatus == false && nft.dayCount > 0) {
      nft.stakeStatus = null;
      nft.evolveStatus = false;
      nft.dayCount = null;
      nft.isStakePaused = true;
      const updatedUserEvolveData = await NFT.findOneAndUpdate(
        { id: nftId },
        nft,
        { new: true } // This option returns the updated document
      );

      res.status(200).json({
        message: "NFT Unstakeed",
        data: resolveNFTImage(updatedUserEvolveData),
        statusCode: 200,
      });
    } else if (nft.evolveStatus == false && nft.dayCount == 0) {
      nft.stakeStatus = false;
      nft.evolveStatus = false;
      nft.dayCount = 0;
      nft.isStakePaused = true;
      const updatedUserEvolveData = await NFT.findOneAndUpdate(
        { id: nftId },
        nft,
        { new: true } // This option returns the updated document
      );

      res.status(200).json({
        message: "NFT Unstakeed",
        data: resolveNFTImage(updatedUserEvolveData),
        statusCode: 200,
      });
    } else {
      res.status(404).json({ message: "NFT not found" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

const burnNFT = async (req, res) => {
  const { nftId, userId } = req.body;
  try {
    const nft = await NFT.findOne({ id: nftId, userId: userId });
    if (!nft) {
      return res.status(404).json({
        message: "NFT not found or you're not the owner",
        statusCode: 404,
      });
    }

    // Update the NFT's status in the database, setting a `burned` flag to true
    await NFT.findOneAndUpdate({ id: nftId }, { $set: { burned: true } });

    return res.json({
      message: "NFT burned successfully",
      statusCode: 200,
      nft,
    });
  } catch (error) {
    console.error("Error burning NFT:", error);
    return res
      .status(500)
      .json({ message: "Error burning NFT", statusCode: 500 });
  }
};

const unEvolve = async (req, res) => {
  const { nftId, userId } = req.body;
  try {
    const nft = await NFT.findOne({ id: nftId });

    if (nft) {
      nft.stakeStatus = null;
      nft.evolveStatus = null;
      nft.dayCount = null;

      const updatedUserEvolveData = await NFT.findOneAndUpdate(
        { id: nftId },
        { ...nft },
        { new: true } // This option returns the updated document
      );
      // const data = await nft.save()

      res.status(200).json({ message: "NFT Unstakeed" });
    } else {
      res.status(404).json({ message: "NFT not found" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

const dayCountZero = async (req, res) => {
  const { nftId } = req.body;
  try {
    const nft = {};
    nft.stakeStatus = true;
    nft.dayCount = 0;

    const updatedNFT = await NFT.findOneAndUpdate(
      { id: nftId },
      nft,
      { new: true } // This option returns the updated document
    );

    res.status(200).json({
      message: "NFT Unstakeed",
      statusCode: 200,
      data: resolveNFTImage(updatedNFT),
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

const downloadGif = async (req, res) => {
  const { nftId } = req.body;
  
  const img = [];
  try {
    const nft = await NFT.findOne({ id: nftId });
    
    if (nft?.evolveCount === 1) {
      img.push(
        signedURL(`${process.env.CLOUD_FRONT_URL}phase-1-gifs/${nft.id}.gif`)
    );
    } else if (nft.evolveCount === 2) {
      img.push(
        signedURL(`${process.env.CLOUD_FRONT_URL}phase-1-gifs/${nft.id}.gif`)
      );
      img.push(
        signedURL(`${process.env.CLOUD_FRONT_URL}phase-2-gifs/${nft.id}.gif`)
      );
    }
     else if (nft.evolveCount === 3) {
      img.push(
        signedURL(`${process.env.CLOUD_FRONT_URL}phase-1-gifs/${nft.id}.gif`)
      );
      img.push(
        signedURL(`${process.env.CLOUD_FRONT_URL}phase-2-gifs/${nft.id}.gif`)
      );
      img.push(
        signedURL(`${process.env.CLOUD_FRONT_URL}phase-3-gifs/${nft.id}.gif`)
      );
    }
    res.status(200).json({
      message: "NFT images fetched",
      statusCode: 200,
      data: img,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addNFTStake,
  getNFTStake,
  unstakeNFT,
  nftEvolve,
  dayCountZero,
  downloadGif,
  burnNFT,
};

// /images ( 0.webp to 3999.webp)

// /phase-1-gifs ( 0.gif to 3999.gif)
// /images-2 (0 to 3999)
