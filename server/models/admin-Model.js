const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },

  email: { type: String, required: true },
  password: { type: String, required: true },
  type: { type: String, required: true, default: 'admin' },
  resetToken: {
    type: String
  },
  resetTokenExpiration: {
    type: Date
  }
},
  { collection: 'admin' }
);

const Admin = mongoose.model('Admin', UserSchema);
module.exports = { Admin }
