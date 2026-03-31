const userModel = require("../models/userModel");

async function getUserInfo(req, res) {
  try {
    // console.log(req.user)
    const userId= req.user;
    // console.log(userId)
    // console.log("hahaha" ,req.user) // SAME as your logic
    if (!userId) {
      return res.status(400).json({
        message: " Login / SignUp first",
      });
    }
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

      return res.status(200).json({
        message : "User info fetched",
        userData : {
            username : user.username,
            account : user.isAccountVerified
        }
      })
  } catch (err) {
    console.log(err);
    return res.status(400).json({
      message: "cant get info",
    });
  }
}

module.exports = { getUserInfo };
