const express = require("express");
const userModel = require("../models/user.model");

const router = express.Router();

router.post("/register", async (req, res) => {
  const user = await userModel.create({
    username: req.body.username,
    password: req.body.password,
  });

  res.status(201).json({
    message: "User created successfully",
    user: user,
  });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await userModel.findOne({ username: username });

  if (!user) {
    return res.status(401).json({
      message: "Username does not exists [ Invalid username ]",
    });
  }

  const ispassword = password === user.password;

  if (!ispassword) {
    return res.status(401).json({
      message: "Password is incorrect [ Invalid password ]",
    });
  }

  res.status(200).json({
    message: "Login successful",
    user: user,
  });

});

module.exports = router;
