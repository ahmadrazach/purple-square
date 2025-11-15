// transactions controller

const Transations = require("../models/transations");
require("dotenv").config();

const getTransations = async (req, res) => {
  console.log(req.body);
  try {
    if (
      req.body?.status?.length &&
      req.body?.type &&
      req.body?.startDate &&
      req.body?.endDate
    ) {
      const transations = await Transations.aggregate([
        {
          $lookup: {
            from: "users", // The name of the User collection
            let: { walletAddress: "$walletAddress", twitter: "$twitter" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $or: [
                      { $eq: ["$walletAddress", "$$walletAddress"] },
                      { $eq: ["$twitter", "$$twitter"] },
                    ],
                  },
                },
              },
              {
                $project: {
                  _id: 0, // Exclude _id from the user document
                  walletAddress: 1,
                  boostDate: 1,
                  // Include other fields as needed
                },
              },
            ],
            as: "user",
          },
        },
        {
          $unwind: {
            path: "$user",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $match: {
            $and: [
              { status: req.body?.status }, // Assuming 'status' is a field in the User collection
              { type: req.body?.type }, // Assuming 'type' is a field in the Transations collection
              {
                created_at: {
                  $gte: new Date(req.body?.startDate),
                  $lte: new Date(req.body?.endDate),
                },
              },
            ],
          },
        },
        {
          $group: {
            _id: "$_id", // Group by a unique identifier, assuming '_id' is unique for transactions
            amount: { $first: "$amount" }, // Preserve the 'amount' field
            trans_id: { $first: "$trans_id" },
            currency: { $first: "$currency" },
            walletAddress: { $first: "$walletAddress" },
            status: { $first: "$status" },
            type: { $first: "$type" },
            twitter: { $first: "$twitter" },
            created_at: { $first: "$created_at" },
            user: { $first: "$user" }, // Preserve the 'user' field
            // Include other fields as needed
          },
        },
      ]);

      res.json({
        data: transations,
        statusCode: 200,
      });
    } else {
      console.log("not empty");
      const transations = await Transations.aggregate([
        {
          $lookup: {
            from: "users", // The name of the User collection
            let: { walletAddress: "$walletAddress", twitter: "$twitter" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $or: [
                      { $eq: ["$walletAddress", "$$walletAddress"] },
                      { $eq: ["$twitter", "$$twitter"] },
                    ],
                  },
                },
              },
              {
                $project: {
                  _id: 0, // Exclude _id from the user document
                  walletAddress: 1,
                  boostDate: 1,
                  // Include other fields as needed
                },
              },
            ],
            as: "user",
          },
        },
        {
          $unwind: {
            path: "$user",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $match: {
            $or: [
              { status: req.body?.status }, // Assuming 'status' is a field in the User collection
              { type: req.body?.type }, // Assuming 'type' is a field in the Transations collection
              {
                created_at: {
                  $gte: new Date(req.body?.startDate),
                  $lte: new Date(req.body?.endDate),
                },
              },
            ],
          },
        },
        {
          $group: {
            _id: "$_id", // Group by a unique identifier, assuming '_id' is unique for transactions
            amount: { $first: "$amount" }, // Preserve the 'amount' field
            trans_id: { $first: "$trans_id" },
            currency: { $first: "$currency" },
            walletAddress: { $first: "$walletAddress" },
            status: { $first: "$status" },
            type: { $first: "$type" },
            twitter: { $first: "$twitter" },
            created_at: { $first: "$created_at" },
            user: { $first: "$user" }, // Preserve the 'user' field
            // Include other fields as needed
          },
        },
        {
          $match: {
            $or: [
              { status: req.body?.status }, // Assuming 'status' is a field in the User collection
              { type: req.body?.type }, // Assuming 'type' is a field in the Transations collection
              // { created_at: { $gte: new Date(req.body?.startDate), $lte: new Date(req.body?.endDate) } }
            ],
          },
        },
      ]);

      res.json({
        data: transations,
        statusCode: 200,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({
      statusCode: 400,
      error: "Internal Server Error",
    });
  }
};

const editTwitter = async (req, res) => {
  try {
    const { id, twitter } = req.body;
    const transation = await Transations.findOneAndUpdate(
      { _id: id },
      {
        twitter: twitter,
      }
    );
    res.json({
      data: transation,
      statusCode: 200,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      statusCode: 400,
      error: "Internal Server Error",
    });
  }
};

const edit_status = async (req, res) => {
  try {
    const { id, status } = req.body;
    const transation = await Transations.findOneAndUpdate(
      { _id: id },
      {
        status: status,
      }
    );
    res.json({
      data: transation,
      statusCode: 200,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      statusCode: 400,
      error: "Internal Server Error",
    });
  }
};

const getTransationsbywalletAddress = async (req, res) => {
  try {
    const walletAddress = req.body.walletAddress.trim();
    const currentYear = new Date().getFullYear();
    const lastYear = new Date().getFullYear() - 1;
    const transactions = await Transations.find({
      $or: [
        {
          walletAddress,
          status: "confirmed",
          created_at: {
            $gte: new Date(`${lastYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31T23:59:59.999Z`),
          },
        },
        {
          "user.walletAddress": walletAddress,
          user: { $exists: true },
          status: "confirmed",
          created_at: {
            $gte: new Date(`${lastYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31T23:59:59.999Z`),
          },
        },
      ],
    });
    const filteredTransactions = transactions.map(transaction => {
      const year = transaction.created_at.getFullYear();
      const month = transaction.created_at.getMonth() + 1; // Months are 0-indexed, so add 1

      return `${year}-${month}`;
    });

    // Remove duplicates
    const uniqueTransactions = [...new Set(filteredTransactions)];
  

    res.json({
      data: filteredTransactions,
      statusCode: 200,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      statusCode: 400,
      error: "Internal Server Error",
    });
  }
};

module.exports = {
  getTransations,
  editTwitter,
  edit_status,
  getTransationsbywalletAddress,
};
