const express = require("express");
const transationRoute = express.Router();
const {
  getTransations,
  editTwitter,
  edit_status,
  getTransationsbywalletAddress,
} = require("../controller/transationController");

transationRoute.post("/get-transations", getTransations);
transationRoute.patch("/edit-twitter", editTwitter);
transationRoute.patch("/edit-status", edit_status);
transationRoute.post(
  "/get-transactionsmonth-by-walletAddress",
  getTransationsbywalletAddress
);

module.exports = transationRoute;