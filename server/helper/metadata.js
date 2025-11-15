const NFT = require("../models/nft");
const signedURL = require("../helper/signedURL");

async function fetchMetadataData(identifier) {
  try {
    const nft = await NFT.findOne({ id: identifier });
    if (nft) {
      let folder = "";
      if (nft._doc.evolveCount === 1) {
        folder = "images/";
      } else if (nft._doc.evolveCount === 2) {
        folder = "images-v2/";
      } else if (nft._doc.evolveCount === 3) {
        folder = "images-v3/standalone/";
      }

      return {
        ...nft._doc,
        image: nft._doc.evolveCount
          ? signedURL(`${process.env.CLOUD_FRONT_URL}${folder}${nft.id}.webp`)
          : signedURL(`${process.env.CLOUD_FRONT_URL}627EEA.png`),
      };
    } else {
      console.error("Failed to fetch metadata:");
    }
  } catch (error) {
    console.error("Error fetching metadata:", error.message);
  }
}

module.exports = { fetchMetadataData };
// // Example usage:
// const metadata_url = "http://api.hereispurpletest.com/49"; // Replace with the actual metadata URL.
// fetchMetadataData(metadata_url);
