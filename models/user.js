const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/auth_demo') 

const userSchema = new mongoose.Schema({
    username: String,
    email : String,
    age : Number,
    password: String
});

module.exports = mongoose.model('User', userSchema);