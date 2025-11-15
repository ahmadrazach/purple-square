//userController.js
const User = require("../models/user");
const axios = require("axios");
require("dotenv").config();
const { fetchMetadataData } = require("../helper/metadata");
const DexNFT = require("../models/dexnft");
const signedURL = require("../helper/signedURL");
const replaceNonUrlWithNull = require("../helper/replaceNonUrlWithNull");
const NFT = require("../models/nft");

const user_details = async (req, res) => {
  try {
    let walletAddress = req.params.walletAddress;
    const API_KEY = process.env.OPENSEA_API_KEY;
    if (process.env.NODE_ENV === "development") {
      walletAddress = "0x2af1a53281f871aD94DD6b0B37AdB28E9D7d3523";
      console.log(walletAddress);
      console.log("development");
    }
    // Make a GET request to the OpenSea API with the API key in the headers
    const response = await axios.get(
      `https://api.opensea.io/api/v2/accounts/${walletAddress}`,
      {
        headers: {
          "X-API-KEY": API_KEY,
        },
      }
    );

    const { username, profile_img_url, address, twitter_username } =
      response.data;

    if (username === null || username === undefined) {
      return res.status(404).json({ error: "User not found" });
    }

    // const { username } = user;

    // Extract the desired user details
    const userDetails = {
      username,
      profileImageUrl: profile_img_url,
      walletAddress: address,
      twitter: twitter_username,
    };

    let userData = await User.findOne({ walletAddress: walletAddress });

    if (!userData) {
      userData = await User.create({
        walletAddress: walletAddress,
        joinDate: new Date(),
      });
    }

    res.json({
      userDetails: {
        ...userDetails,
        ...userData._doc,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// for development/ testing api
const test_user_nft = async (req, res) => {
  try {
    let userAccount = req.query.account; // account is passed as a query parameter
    const API_KEY = process.env.OPENSEA_API_KEY;
    // const contractAddress = "0x21baf34dbdf520c47a2f45228c4c3d7fa7508777";
    const contractAddress = "0x37469c7ac3339f8ff25be3ea21a9a8a03d64ce82";
    const openseaAPI =
      "https://testnets-api.opensea.io/v2/chain/sepolia/account/";
    if (process.env.NODE_ENV === "development") {
      userAccount = "0x28aA5e06c684a0ca7Ac51679E761565E8Bc854dc"; // remove this line before deployment
    }
    const headers = {
      accept: "application/json",
      "X-API-KEY": API_KEY,
    };

    const url = `${openseaAPI}${userAccount}/nfts?collection=627eea-1&limit=200`;
    const response = await axios.get(url, {
      headers: headers,
    });
    const nftMetadata = response.data.nfts.map(async (nft) => {
      const { ...rest } = await fetchMetadataData(nft.identifier);
      return {
        tokenId: rest.id,
        ...rest,
      };
    });
    const nfts = await Promise.all(nftMetadata);
    //find user by woallet address where wallet address is userAccount
    await User.findOneAndUpdate(
      { walletAddress: userAccount },
      { nftHold: nfts.length },
      { new: true }
    );
    res.json({
      statusCode: 200,
      data: nfts,
    });
  } catch (error) {
    console.error(error);
    let userAccount = req.query.account; // account is passed as a query parameter
    // userAccount = "0xc9Aa32D8fb86B1a7dCd75349d4054Cb5c8Dad990"; // remove this line before deployment
    let user = await User.findOne({ walletAddress: userAccount });
    // console.log(userAccount, user);
    if (user) {
      const nftMetadata = await Promise.all(
        user.nftCollection.map(async (ele) => {
          const { ...rest } = await fetchMetadataData(ele.id);
          return {
            tokenId: rest.id,
            ...rest,
          };
        })
      );

      res.json({
        statusCode: 200,
        data: nftMetadata,
      });
      return;
    } else {
      res
        .status(400)
        .json({ statusCode: 400, error: "Not able to verify user collection" });
    }
  }
};

const user_nft = async (req, res) => {
  try {
    let userAccount = req.query.account; // account is passed as a query parameter
    const API_KEY = process.env.OPENSEA_API_KEY;
    const contractAddress = "0x21baf34dbdf520c47a2f45228c4c3d7fa7508777";
    // const contractAddress = "0x37469c7ac3339f8ff25be3ea21a9a8a03d64ce82";

    const openseaAPI = "https://api.opensea.io/v2/chain/ethereum/account/";
    if (process.env.NODE_ENV === "development") {
      userAccount = "0x2af1a53281f871aD94DD6b0B37AdB28E9D7d3523"; // remove this line before deployment
    }
    const headers = {
      accept: "application/json",
      "X-API-KEY": API_KEY,
    };

    const url = `${openseaAPI}${userAccount}/nfts?collection=627eea&limit=200`;
    const response = await axios.get(url, {
      headers: headers,
    });
    const nftMetadata = response.data.nfts.map(async (nft) => {
      const { ...rest } = await fetchMetadataData(nft.identifier);
      return {
        tokenId: rest.id,
        ...rest,
      };
    });
    const nfts = await Promise.all(nftMetadata);
    //find user by woallet address where wallet address is userAccount
    await User.findOneAndUpdate(
      { walletAddress: userAccount },
      { nftHold: nfts.length },
      { new: true }
    );
    res.json({
      statusCode: 200,
      data: nfts,
    });
  } catch (error) {
    console.error(error);
    let userAccount = req.query.account; // account is passed as a query parameter
    // userAccount = "0xc9Aa32D8fb86B1a7dCd75349d4054Cb5c8Dad990"; // remove this line before deployment
    let user = await User.findOne({ walletAddress: userAccount });
    // console.log(userAccount, user);
    if (user) {
      const nftMetadata = await Promise.all(
        user.nftCollection.map(async (ele) => {
          const { ...rest } = await fetchMetadataData(ele.id);
          return {
            tokenId: rest.id,
            ...rest,
          };
        })
      );

      res.json({
        statusCode: 200,
        data: nftMetadata,
      });
      return;
    } else {
      res
        .status(400)
        .json({ statusCode: 400, error: "Not able to verify user collection" });
    }
  }
};

const verify_twitter_id = async (req, res) => {
  try {
    const { username } = req.body;
    console.log(username);
    const response = await axios.get(
      `https://api.twitter.com/2/users/by?usernames=${username.slice(1)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.BEARER_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response.data);

    const { data, errors } = response.data;

    if (errors) {
      const errorValues = errors.map((error) => error.value);
      return res.status(400).json({ errors: errorValues });
    }

    return res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "An error occurred" });
  }
};

const editBoostdate = async (req, res) => {
  try {
    const { walletAddress, boostStatus } = req.body;

    //update boostdate of user in user table current date
    if (boostStatus === false) {
      const user = await User.findOneAndUpdate(
        { walletAddress: walletAddress },
        {
          boostDate: new Date(),
        }
      );
      res.json({ data: true, status: 200 });
    } else {
      const user = await User.findOneAndUpdate(
        { walletAddress: walletAddress },
        {
          boostDate: null,
        }
      );
      res.json({ data: true, status: 200 });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({
      status: 400,
      error: "Internal Server Error",
    });
  }
};

const userDex = async (req, res) => {
  try {
    let userAccount = req.body.walletAddress; // account is passed as a query parameter
    const API_KEY = process.env.OPENSEA_API_KEY;
    let collection = req.body.collection;
    const contractAddress = "0x21baf34dbdf520c47a2f45228c4c3d7fa7508777";
    const openseaAPI = "https://api.opensea.io/v2/chain/ethereum/account/";
    if (process.env.NODE_ENV === "development") {
      userAccount = "0x2af1a53281f871aD94DD6b0B37AdB28E9D7d3523"; // remove this line before deployment
    }
    const headers = {
      accept: "application/json",
      "X-API-KEY": API_KEY,
    };
    const animals = {
      cats: [],
      sharks: [],
      dragons: [],
      chickens: [],
      crocs: [],
    };

    const egg = {
      chickens: [
        "white chicken",
        "dark pale chicken",
        "light pale chicken",
        "red white chicken",
        "white red chiken",
        "yellow chicken",
      ],
      crocs: [
        "white croc",
        "light spec croc",
        "red spec croc",
        "light camo croc",
        "dark camo croc",
        "green flame croc",
      ],
      dragons: [
        "orange dragon",
        "blue dragon",
        "green dragon",
        "flame dragon",
        "red dragon",
        "purple flame dragon",
      ],
      cats: [
        "white cat",
        "black cat",
        "pink cat",
        "orange cat",
        "brown cat",
        "dark purple cat",
      ],
      sharks: [
        "white shark",
        "grey shark",
        "black shark",
        "red shark",
        "orange shark",
        "blue shark",
      ],
    };
    const url = `${openseaAPI}${userAccount}/nfts?collection=627eea&limit=200`;
    const response = await axios.get(url, {
      headers: headers,
    });
    const nftMetadata = response.data.nfts;

    await Promise.all(
      nftMetadata.map(async (nft) => {
     
      const nftdata=await  NFT.findOne({ id: nft?.identifier , evolveCount: { $gt: 0 } });
  

        if (nftdata) {
        
        const nftdex = await DexNFT.findOne({ id: nftdata?.id });
       
        const name = nftdex?.attributes[0]?.value?.toLowerCase();
        const animal = nftdex?.attributes[1]?.value?.toLowerCase();
        const url = `${process.env.CLOUD_FRONT_URL}purpledex-phase-${
          collection === "egg" ? 1 : 3
        }/${collection === "egg" ? name : `grown ${animal}`}.png`;
       const imageUrl= signedURL(url);

        if (collection == "egg") {
          let data={};
          if (name?.includes("chicken")) {
         
            const index = egg.chickens?.indexOf(name);
            if (name==="dark pale chicken" || name==="light pale chicken" || name==="white red chiken") {
               data={
                imageUrl: imageUrl,
                Rarity: "Common"
              }
              egg.chickens[index] = data;
            } else if (name==="white chicken" || name==="red white chicken" || name==="yellow chicken") {
               data={
                imageUrl: imageUrl,
                Rarity: "Rare"
              }
              egg.chickens[index] = data;
            } 
          } else if (name?.includes("croc")) {
         
            const index = egg.crocs.indexOf(name);
           
            if (name==="red spec croc" || name==="light spec croc" || name==="white croc" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Common"
              }
              egg.crocs[index] = data;
            } else if (name==="light camo croc" || name==="dark camo croc") {
               data={
                imageUrl: imageUrl,
                Rarity: "Rare"
              }
              egg.crocs[index] = data;
            }
            else if (name==="green flame croc" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Super Rare"
              }
              egg.crocs[index] = data;
            }

          } else if (name?.includes("dragon")) {
           
          

            const index = egg.dragons.indexOf(name);
            if (name==="orange dragon" || name==="blue dragon" || name==="green dragon" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Common"
              }
              egg.dragons[index] = data;
            } else if (name==="flame dragon" || name==="red dragon" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Rare"
              }
              egg.dragons[index] = data;
            }
            else if (name==="purple flame dragon" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Super Rare"
              }
              egg.dragons[index] = data;
            }
          } else if (name?.includes("cat")) {
       
            const index = egg.cats?.indexOf(name);
            if (name==="white cat" || name==="black cat" || name==="pink cat" ) {
              data={
                imageUrl: imageUrl,
                Rarity: "Common"
              }
              egg.cats[index] = data;
            } else if (name==="orange cat" || name==="brown cat" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Rare"
              }
              egg.cats[index] = data;
            }
            else if (name==="dark purple cat" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Super Rare"
              }
              egg.cats[index] = data;
            }
            
          } else if (name?.includes("shark")) {
            const index = egg.sharks?.indexOf(name);
            if (name==="white shark" || name==="grey shark" || name==="black shark" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Common"
              }
              egg.sharks[index] = data;
            } else if (name==="red shark" || name==="orange shark" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Rare"
              }
              egg.sharks[index] = data;
            }
            else if (name==="blue shark" ) {
               data={
                imageUrl: imageUrl,
                Rarity: "Super Rare"
              }
              egg.sharks[index] = data;
            }
          }
        } else if (collection === "animal" && nftdata.evolveCount>1) {
          if (animal === "chicken") {
             data={
              imageUrl: imageUrl,
              breedText:"Bocking with intensity, ready to unleash an intergalactic dance of feathers on any challenger foolish enough to pick a fight."
            }
            animals.chickens[0]=data;
          }
          else if (animal === "croc"){ 
             data={
              imageUrl: imageUrl,
              breedText:"Stealthy like a ninja in the shadows, leaving rivals scratching their heads. Equip with a bite that would make any lurking opponents regret getting too close.    "
            }

            animals.crocs[0]=data;
          }
          else if (animal === "dragon"){
            data={
              imageUrl: imageUrl,
              breedText:"Ready to unleash their fiery power when provoked, do not attack these creatures with the expectation to survive."
            }
            animals.dragons[0]=data;
          }
          else if (animal === "cat"){
             data={
              imageUrl: imageUrl,
              breedText:"Strapped with meow power and claws that are battle-tested to whisker away opponents, this feline turns the battlefield into its own personal playground."
            }

            animals.cats[0]=data;}
          else if (animal === "shark") {
            
             data={
              imageUrl: imageUrl,
              breedText:"Finding yourself in front of one of these creatures can mean life or death. Be prepared for the ultimate showdown, aggressive swimming and a bite that packs a tidal punch."
            }
            animals.sharks[0]=data;}
        }
      }
      })
    );

 
    if (collection === "egg") {
   
      egg.chickens = replaceNonUrlWithNull(egg.chickens);
      egg.crocs = replaceNonUrlWithNull(egg.crocs);
      egg.dragons = replaceNonUrlWithNull(egg.dragons);
      egg.cats = replaceNonUrlWithNull(egg.cats);
      egg.sharks = replaceNonUrlWithNull(egg.sharks);
    }

    res.json({
      statusCode: 200,
      collection: collection === "egg" ? egg : animals,
    });
  } catch (error) {
    console.error(error);
    res
      .status(400)
      .json({ statusCode: 400, error: "Not able to verify user collection" });
  }
};









//////////////////////new code//////////////////////
// const userDex = async (req, res) => {
//   try {
//     let { walletAddress, collection } = req.body;
//     const API_KEY = process.env.OPENSEA_API_KEY;
//     const contractAddress = "0x21baf34dbdf520c47a2f45228c4c3d7fa7508777";
//     const openseaAPI = "https://api.opensea.io/v2/chain/ethereum/account/";

//     if (process.env.NODE_ENV === "development") {
//       walletAddress = "0x2af1a53281f871aD94DD6b0B37AdB28E9D7d3523"; // remove this line before deployment
//     }

//     const headers = {
//       accept: "application/json",
//       "X-API-KEY": API_KEY,
//     };

//     const animals = { cat: [], shark: [], dragon: [], chicken: [], croc: [] };
//     const egg = {
//       chicken: ["white chicken", "dark pale chicken", "light pale chicken", "red white chicken", "white red chiken", "yellow chicken"],
//       croc: ["white croc", "light spec croc", "red spec croc", "light camo croc", "dark camo croc", "green flame croc"],
//       dragon: ["orange dragon", "blue dragon", "green dragon", "flame dragon", "red dragon", "purple flame dragon"],
//       cat: ["white cat", "black cat", "pink cat", "orange cat", "brown cat", "dark purple cat"],
//       shark: ["white shark", "grey shark", "black shark", "red shark", "orange shark", "blue shark"],
//     };

//     const url = `${openseaAPI}${walletAddress}/nfts?collection=627eea&limit=200`;
//     const response = await axios.get(url, { headers });
//     const nftMetadata = response.data.nfts;

//     await Promise.all(nftMetadata.map(async (nft) => {
//       const nftdata = await NFT.findOne({ id: nft?.identifier, evolveCount: { $gt: 0 } });

//       if (nftdata) {
//         const nftdex = await DexNFT.findOne({ id: nftdata?.id });
//         const name = nftdex?.attributes[0]?.value?.toLowerCase();
//         const animal = nftdex?.attributes[1]?.value?.toLowerCase();
//         const imageUrl = signedURL(`${process.env.CLOUD_FRONT_URL}purpledex-phase-${collection === "egg" ? 1 : 3}/${collection === "egg" ? name : `grown ${animal}`}.png`);

//         if (collection === "egg") {
//           const index = egg[animal]?.indexOf(name);
//           console.log(index);
//           if (egg[animal].hasOwnProperty(name) && index !== -1) {
//             console.log("inside if");
//             const rarity = getRarity(name);
//             egg[index] = { url: imageUrl, Rarity: rarity };
//           }
//         } else if (collection === "animal" && nftdata.evolveCount > 1) {
//           const breed = getBreedData(animal);
       
//           animals[animal] = { url: imageUrl, breed: breed };
//         }
//       }
//     }));

//     if (collection === "egg") {
//       Object.keys(egg).forEach((key) => egg[key] = replaceNonUrlWithNull(egg[key]));
//     }

//     res.json({ statusCode: 200, collection: collection === "egg" ? egg : animals});
//   } catch (error) {
//     console.error("Error in userDex:", error);
//   }
// }
// Helper function to get rarity based on name
// function getRarity(name) {
//   if (name.includes("dark pale chicken") || name.includes("light pale chicken") || name.includes("white red chicken")) {
//     return "Common";
//   } else if (name.includes("white chicken") || name.includes("red white chicken") || name.includes("yellow chicken")) {
//     return "Rare";
//   } else if (name.includes("green flame croc")) {
//     return "Super Rare";
//   } else if (name.includes("flame dragon") || name.includes("red dragon")) {
//     return "Rare";
//   } else if (name.includes("purple flame dragon")) {
//     return "Super Rare";
//   } else if (name.includes("dark purple cat")) {
//     return "Super Rare";
//   } else {
//     return "Common"; // Default value if the name doesn't match any conditions
//   }
// }


// Helper function to get breed data based on animal
// function getBreedData(animal) {
//   switch (animal) {
//     case "chicken":
//       return "Bocking with intensity, ready to unleash an intergalactic dance of feathers on any challenger foolish enough to pick a fight.";
//     case "croc":
//       return "Stealthy like a ninja in the shadows, leaving rivals scratching their heads. Equipped with a bite that would make any lurking opponents regret getting too close.";
//     case "dragon":
//       return "Ready to unleash their fiery power when provoked. Do not attack these creatures with the expectation to survive.";
//     case "cat":
//       return "Strapped with meow power and claws that are battle-tested to whisker away opponents. This feline turns the battlefield into its own personal playground.";
//     case "shark":
//       return "Finding yourself in front of one of these creatures can mean life or death. Be prepared for the ultimate showdown, aggressive swimming, and a bite that packs a tidal punch.";
//     default:
//       return "Default Breed"; // Default value if the animal is not recognized
//   }
// }


module.exports = {
  user_details,
  test_user_nft,
  user_nft,
  verify_twitter_id,
  editBoostdate,
  userDex,
};
