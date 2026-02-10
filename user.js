const mongoose = require("mongoose");
const connect = mongoose.connect("mongodb://127.0.0.1:27017/login")

.then(() => console.log("mongoose successfully connected"))
.catch((err) => console.log("connection error", err));

//schema

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    userid: {
        type: String,
        required: true,
        unique: true
    },
    phno: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("user", userSchema);
