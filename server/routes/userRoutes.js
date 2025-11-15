//userRoutes.js
const express = require("express");

const userRoute = express.Router();
const {
  user_details,
  test_user_nft,
  user_nft,
  verify_twitter_id,
  editBoostdate,
  userDex,
} = require("../controller/userController");

userRoute.get("/user-details/:walletAddress", user_details);
userRoute.post("/verify-twitter-id", verify_twitter_id);
userRoute.patch("/edit-boostdate", editBoostdate);

userRoute.get("/user-nft", user_nft); //production
// userRoute.get("/user-nft", test_user_nft); //development
userRoute.post("/userdex", userDex);

module.exports = userRoute;
