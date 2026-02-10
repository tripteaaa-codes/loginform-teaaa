const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const User = require("../models/user");


const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/register", (req, res) => {
       res.render("register");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/register", async (req , res) => {
    try {
        console.log("BODY:", req.body);

        const { username, userid, phno, password } = req.body;

        const existUser = await User.findOne({ userid });

        if (existUser) {
            return res.send("userID already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            username,
            userid,
            phno,
            password: hashedPassword
        });
        res.send("registration successfully");
    } catch (err) {
        console.log("REGISTRATION ERROR", err);
        res.send("registration error");
    }
});

app.post("/login", async (req, res) => {
    const { loginid, password } = req.body;

    try {
        const user = await User.findOne({ userid: loginid });

        if (!user) {
            return res.send("Invalid UserID");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            res.send("Login Successful");
        } else {
            res.send("Wrong Password");
        }
    } catch (err) {
        console.log(err);
        res.send("Login Error");
    }
});


const PORT = 1323;
app.listen(PORT, () => {
    console.log(`server running on port: ${PORT}`);
});