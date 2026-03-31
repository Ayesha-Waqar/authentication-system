const jwt = require("jsonwebtoken");

async function authUser(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized . Kindly login again",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  //  console.log(decoded)
    if(decoded.id){
        req.user= decoded.id; 
        // console.log(req.user)
    }
    else{
        return res.status(401).json({
            message : "unauthorized"
        })
    }
     next();
  } catch (err) {
    console.log(err);
  }
 
}
module.exports = {authUser};
