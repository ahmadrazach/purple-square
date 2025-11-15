const { Admin } = require("../models/admin-Model");
require("dotenv").config();
const bcrypt = require("bcrypt");
const { generateResetToken } = require("../helper/generateResetToken");
const { sendMail } = require("../helper/sendmail");
// const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// const signup = async (req, res, next) => {
//   const { email, password } = req.body;

//   try {
//     // Check if admin already exists
//     const existingAdmin = await Admin.findOne({ email });
//     if (existingAdmin) {
//       return res.status(400).json({ message: "Admin already exists" });
//     }

//     // Encrypt the password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create a new admin with encrypted password
//     const newAdmin = new Admin({ email, password: hashedPassword });

//     await newAdmin.save();

//     res.status(201).json({ message: "Admin created successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

const login = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await Admin.findOne({ email });
  if (user) {
    const newpassword = await bcrypt.compare(password, user?.password);
    console.log(newpassword);

    if (newpassword) {
      user.password = password;
      const token = jwt.sign({ email }, process.env.JWT_TOKEN, {
        expiresIn: "1h",
      });
      res.status(200).json( {token:token, status: 200, message: "login successfully" });
    } else {
      res.status(404).json("wrong password");
    }
  } else {
    res.status(404).json("wrong Email");
  }
};

const forgetpassword = async (req, res) => {
  const email = req.body.email;
  const user = await Admin.findOne({ email });
  if (!user) {
    res.json("wrong email");
  }

  const resetToken = generateResetToken();
  const resetTokenExpires = new Date(Date.now() + 3600000);
  const resetUrl = `${process.env.SERVER_URL}/reset-password?token=${resetToken}`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.NODEMAILER_EMAIL,
      password: process.env.NODEMAILER_PASSWORD,
    },
  });

  const sendmail = await sendMail(user, resetUrl);
};

const resetPassword = async (req, res) => {
  const token = req.params.token;
  const newPassword = req.body.password;

  const user = await Admin.findOne({
    resetToken: token,
    resetTokenExpiration: {
      $gt: Date.now(),
    },
  });
  if (!user) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }

  const hashedPassword = await bcrypt.hash(newPassword, 12);
  user.password = hashedPassword;
  user.resetToken = undefined;
  user.resetTokenExpiration = undefined;
  await user.save();
  res.status(200).json({
    message: "Password updated successfully",
  });
};

module.exports = { login, forgetpassword, resetPassword };
