// backend/models/User.js
const mongoose = require('mongoose');

// User schema definition
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    resetPasswordToken: String,  // Field to store the password reset token
    resetPasswordExpires: Date,  // Field to store the expiration date of the reset token
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
