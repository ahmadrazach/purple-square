const http = require("http");
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");
require("dotenv").config();
const axios = require("axios");
const coinbase = require("coinbase-commerce-node");
const Twit = require("twit"); // Twitter client library
const adminRoute = require("./routes/adminRoutes");
const userRoute = require("./routes/userRoutes");
const transationRoute = require("./routes/transationRoutes");

const NFT = require("./models/nft");
const nftRoute = require("./routes/nftRoutes");
const socketIO = require("socket.io");
app.use(express.json());
const server = http.createServer(app);
const User = require("./models/user.js");
const Transations = require("./models/transations");
const { randomUUID } = require("crypto");
const { Admin } = require("./models/admin-Model.js");
const fs = require("fs");

//socket.io connection
const io = socketIO(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  socket.on("join_room", (data) => {
    socket.join(data);
    io.to(data).emit("room_joined", "New user joined room: " + data);
  });

  socket.on("disconnect", () => {});
});

const twitterConfig = {
  consumer_key: process.env.CONSUMER_KEY,
  consumer_secret: process.env.CONSUMER_SECRET,
  access_token: process.env.ACCESS_TOKEN,
  access_token_secret: process.env.ACCESS_TOKEN_SECRET,
};

const TwitterClient = new Twit(twitterConfig);
const Client = coinbase.Client;
const Webhook = coinbase.Webhook;
const resources = coinbase.resources;

Client.init(process.env.COINBASE_API);

//cronJobs
const job = require("./cron-jobs/nftStakeTimer.js");
const { fetchMetadataData } = require("./helper/metadata");
const { getSignedUrl } = require("@aws-sdk/cloudfront-signer");
const signedURL = require("./helper/signedURL");
const DexNFT = require("./models/dexnft.js");
job.start();
// Connect to the database
mongoose
  .connect(process.env.mongodb_uri, {
    dbName: "purpleSquare",
  })
  .then(() => console.log("Database has been connected"))
  .catch((error) => console.log(`Error in database ${error}`));
// Use cors middleware
app.use(express.json());
app.use(cors());

function rawBody(req, res, next) {
  req.setEncoding("utf8");

  var data = "";

  req.on("data", function (chunk) {
    data += chunk;
  });

  req.on("end", function () {
    req.rawBody = data;

    next();
  });
}

app.use(
  express.json({
    verify: (req, res, next) => {
      const url = req.originalUrl;
      if (url.startsWith("/webhook")) {
        // req.rawBody = buf.toString();
        req.setEncoding("utf8");

        var data = "";

        req.on("data", function (chunk) {
          data += chunk;
        });

        req.on("end", function () {
          req.rawBody = data;

          next();
        });
      }
    },
  })
);

// Define routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

//---------Routes-----------------//
app.use("/admin", adminRoute);
app.use("/nft", nftRoute);
app.use("/user", userRoute); //user route
app.use("/transactions", transationRoute); //admin route

app.post("/checkout", async (req, res) => {
  console.log(req.body);
  const { amount, currency, userId, type, twitterName, month } = req.body;
  console.log("🚀 ~ file: index.js:129 ~ app.post ~ month:", month);
  month.toLowerCase();
  const trans_id = randomUUID();
  try {
    var chargeData = {
      name:
        type === "boost"
          ? "Join the Boosted Membership"
          : "Instant Evolution Rights - 30 Days",
      description:
        type === "boost"
          ? "Signup to get access to exclusive discounts and services offered by the 627EEA organization."
          : "You can instantly evolve your squares for the next 30 days.",
      local_price: {
        amount: amount,
        currency: currency,
      },
      pricing_type: "fixed_price",
      metadata: {
        trans_id,
        walletAddress: userId,
        type: type,
      },
    };

    const user = await User.findOne({ walletAddress: userId });
    if (user && twitterName) {
      await User.findOneAndUpdate(
        { walletAddress: userId },
        { twitter: twitterName }
      );
    }

    await Transations.create({
      amount,
      currency,
      trans_id,
      type,
      walletAddress: userId,
      twitter: twitterName,
      month: month,
    });

    const charge = await resources.Charge.create(chargeData);

    // Trans table here id
    res.status(200).json({ charge });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error });
  }
});

app.post("/webhook", async (req, res) => {
  try {
    const event = Webhook.verifyEventBody(
      JSON.stringify(req.body),
      req.headers["x-cc-webhook-signature"],
      process.env.COINBASE_WEBHOOK_SECRET
    );

    const type = event.data.metadata.type;
    const walletAddress = event.data.metadata.walletAddress;
    const trans_id = event.data.metadata.trans_id;
    console.log(event.type, req.body);
    if (event.type === "charge:confirmed") {
      const amount = event.data.pricing.local.amount;
      const currency = event.data.pricing.local.currency;
      await Transations.findOneAndUpdate(
        { trans_id },
        {
          status: "confirmed",
        }
      );

      if (type === "evolve") {
        await User.findOneAndUpdate(
          { walletAddress },
          { $set: { lastPerchasDate: new Date(), evolveDate: new Date() } }
        );
      } else if (type === "boost") {
        await User.findOneAndUpdate(
          { walletAddress },
          { $set: { lastPerchasDate: new Date(), boostDate: new Date() } }
        );
      }

      io.to(walletAddress).emit("transaction_update", {
        status: "success",
        walletAddress,
        type,
      });

      console.log(amount, currency);
      console.log(req.body);
      // handel charge confirmed case i.e log into databse etc...
    }

    if (event.type === "charge:failed") {
      //handel charge failed case
      console.log(event.type);
      console.log(req.body);

      await Transations.findOneAndUpdate(
        { trans_id },
        {
          status: "failed",
        }
      );

      io.to(walletAddress).emit("transaction_update", {
        status: "failed",
        walletAddress,
        type,
      });
    }
    if (event.type === "charge:delayed") {
      //handel charge delayed case
      console.log(event.type);
      console.log(req.body);
      await Transations.findOneAndUpdate(
        { trans_id },
        {
          status: "delayed",
        }
      );

      io.to(walletAddress).emit("transaction_update", {
        status: "delayed",
        walletAddress,
        type,
      });
    }
    if (event.type === "charge:pending") {
      //handel charge pending case
      console.log(event.type);
      console.log(req.body);
      await Transations.findOneAndUpdate(
        { trans_id },
        {
          status: "pending",
        }
      );

      io.to(walletAddress).emit("transaction_update", {
        status: "pending",
        walletAddress,
        type,
      });
    }

    if (event.type === "charge:created") {
      io.to(walletAddress).emit("transaction_update", {
        status: "pending",
        walletAddress,
        type,
      });
    }

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error });
  }
});

//............................................//

//------------------------------------------
// Create a new user

// app.post("/create-newuser", async (req, res) => {
//   try {
//     const { connectedUsers, walletAddress } = req.body;
//     let owner = await User.findOne({ owner: connectedUsers[0] });
//     if (owner) {
//       owner.connectedUsers = connectedUsers;
//       owner.save().then((result) => res.json(result));
//       return;
//     }

//     // Create a new user
//     const newUser = new User({
//       owner: connectedUsers[0],
//       walletAddress,
//       // connectedUsers: connectedUsers, // Push the connectedUserName into the array
//       boostStatus: "inactive",
//       joinDate: new Date(),
//       lastPerchasDate: null,
//     });
//     // Save the user to the database
//     const user = await newUser.save();

//     return res.json(user);
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ error: "Server error" });
//   }
// });

// //api for get user by address
// app.post("/getuserbyaddress", async (req, res) => {
//   try {
//     const walletAddress = req.body.walletAddress;
//     const user = await User.findOne({ walletAddress: walletAddress });
//     delete user.walletAddress;
//     delete user.owner;
//     res.status(200).json(user);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

// //create a new user
// app.post("/create-user", async (req, res) => {
//   try {
//     const { walletAddress } = req.body;
//     let existUser = await User.findOne({ walletAddress: walletAddress });
//     if (existUser) {
//       return res.status(404).json({ message: "User already exist" });
//     } else {
//       const newUser = new User({
//         walletAddress: walletAddress,
//         joinDate: new Date(),
//         lastPerchasDate: null,
//         boostStatus: "inactive",
//       });
//       const user = await newUser.save();
//       return res.status(200).json({ message: "User created successfully" });
//     }
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ error });
//   }
// });

// app.post("/getsingleuser", async (req, res) => {
//   try {
//     const name = req.body.name;
//     const users = await User.find({ owner: name });
//     res.json(users);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

// login for admin
// app.post("/admin/signin", async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await Admin.findOne({ email });

//     if (!user) {
//       return res.status(401).json({ error: "Invalid email!" });
//     }

//     // Check if the provided password matches the stored hashed password
//     if (user.password !== password) {
//       return res.status(401).json({ error: "Password is incorrect!" });
//     }

//     // If the email and password match, login is successful
//     res.json({ message: "Login successful" });
//   } catch (error) {
//     console.error("Error during sign-in:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

////////////  Update NFTs  ////////////

// Function to update NFT collection in MongoDB
async function updateNFTCollection(data) {
  const { name, description, attributes } = data;

  const [egg, number] = name?.split(" #");
  const id = { number: parseInt(number) };


  // console.log(`Updating NFT with id ${id}... ${name} ${description} ${attributes}`);
  try {
    // // Number(id);
    const result = await NFT.findOneAndUpdate(
      { id: id.number },
      {
        name: name,
        description: description,
        attributes: attributes,
      }
    );

    if (result) {
      console.log(`NFT with id ${id} updated successfully`);
    } else {
      console.error(`NFT with id ${id} not found`);
    }
  } catch (error) {
    console.error(`Error updating NFT with id ${id}: ${error.message}`);
  }
}

// Function to read JSON files in a loop
async function processJSONFiles() {
  const folderPath = "./new_metadata";
  fs.readdir(folderPath, async (err, files) => {
    if (err) {
      console.error(`Error reading directory: ${err.message}`);
      return;
    }

    for (const file of files) {
      console.log(`Processing file ${file}...`);
      if (file) {
        const filePath = `${folderPath}/${file}`;
        const id = file; // Assuming the ID is the filename without the extension
        const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

        if (data) {
          //loop through the data and update the nft

          for (let index = 1; index < data.length; index++) {
            // const [name, number] = data[index]?.name.split(" #");

            // data[index].name= 'EGG #999' saprate 999

            console.log(id);
            await updateNFTCollection(data[index]);
          }
          // console.log(`Updating NFT with id ${data}...`);

          // return
        } else {
          console.log(
            `Skipping file ${file} as it does not have an 'id' field.`
          );
        }
      }
    }
    return true;
  });
}

// app.post("/upload-nft", async (req, res) => {
//   try {
//     const updatedData = await processJSONFiles();
//     if (updatedData) {
//       res.json({ message: "NFT uploaded successfully" });
//     }
//     //   const readData = fs.readFileSync("ref.json");
//     //   const data = readData ? JSON.parse(readData) : [];
//     //   console.log(data[1])
//     //   for (let index = 0; index < data.length; index++) {
//     //    data[index].id=index;
//     //     await DexNFT.create(data[index]);
//     //   }
//     //   res.json({ message: "NFT uploaded successfully" });
//     // } catch (error) {
//     //   console.error(error);
//     //   return res.status(500).json({ error });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ error });
//   }
// });

// // API endpoint to update NFT collection in MongoDB

// app.get("/update-nft", async (req, res) => {
//   try {
//    const result= await processJSONFiles();
//     // for (let index = 0; index < 4000; index++) {
//     //   let nftDetails = await NFT.findOne({ id: index });

//     //   // console.log(nftDetails);
//     //   const evolvedOn = Math.abs(Math.floor((new Date(nftDetails?.evolve?.evolveTime).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));
//     //   if (nftDetails && (evolvedOn > 30 && nftDetails.evolveDayCount !== null)  ) {
//     //     console.log(evolvedOn, nftDetails.evolveDayCount, index);
//     //     // nftDetails.evolveDayCount = null;
//     //     // nftDetails.dayCount = null;
//     //     // nftDetails.evolveStatus = null;
//     //     // nftDetails.isStakePaused = false;
//     //     // nftDetails.stakeStatus = null;
//     //     // nftDetails.save();
//     //   }
//     // }
//     if (result) {

//     res.json({ message: "NFT uploaded successfully"});
//     }
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ error });
//   }
// });

//////////////////////////////////////------//////////////////////////////////////

// app.get("/reset-nft", async (req, res) => {
//   for (let index = 0; index < 50; index++) {
//    await NFT.findOneAndUpdate(
//       { id: index },
//       {
//         stakeStatus: null,
//         evolveCount: 0,
//         dayCount: null,
//         evolveDayCount: null,
//         evolveStatus: null,
//         isStakePaused: true,
//       }
//       );
//       let config = {
//         method: 'post',
//         url: `https://api.opensea.io/api/v2/chain/ethereum/contract/${process.env.CONTRACT_ADDRESS}/nfts/${index}/refresh`,
//         headers: {
//           'x-api-key': process.env.OPENSEA_API_KEY
//         }
//       };

//       axios.request(config)

//     }
//     res.json({ message: "NFT reset successfully" });
// });

// app.get("/all-users", async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json(users);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// }
// );
app.get("/:nftId", async (req, res) => {

  const nftId = req.params.nftId;

  try {
    const nftTrim = nftId.split("#").pop();
    if (!Number(nftTrim) && Number(nftTrim) !== 0) {
      return res.status(400).json({ msg: "invalid nft" });
    }
    const nft = await NFT.findOne({ id: Number(nftTrim) });
   
    if (nft) {
      let folder = 0;
      let attributes = 0;
      if (nft._doc.evolveCount === 1) {
        folder = "phase-1-gifs/";
        attributes = 0;
      } else if (nft._doc.evolveCount === 2) {
        attributes = 1;
        folder = "phase-2-gifs/";
      } else if (nft._doc.evolveCount === 3) {
        attributes = 2;
        folder = "phase-3-gifs/";
      }
      // const folder = nft._doc.evolveCount === 1 ? "phase-1-gifs/" : "phase-2-gifs/"
      if (nft.evolveCount) {

        return res.json({
          id: nft.id,
          name: nft.versions[attributes].name,
          description: nft.description,
          attributes: nft.versions[attributes].attributes,
          image: signedURL(
            `${process.env.CLOUD_FRONT_URL}${folder}${nft.id}.gif`
          ),
        });
      } else {
        return res.json({
          name: `627EEA #${nftId}`,
          description: "Evolve your square to unlock the 627EEA experience",
          image: signedURL(`${process.env.CLOUD_FRONT_URL}627EEA.png`),
          attributes: [
            {
              trait_type: "Stage",
              value: "Square",
            },
            {
              trait_type: "Background",
              value: "627EEA",
            },
          ],
        });
      }
    } else {
      return res.status(404).json({ error: "NFT not found" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error });
  }
});

// function omit(obj, omitKey) {
//   return Object.keys(obj).reduce((result, key) => {
//     if (!omitKey.includes(key)) {
//       result[key] = obj[key];
//     }
//     return result;
//   }, {});
// }

// // Start the server
const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
