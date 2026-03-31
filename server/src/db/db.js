
const mongoose = require('mongoose');


async function connectDB(){
    await mongoose.connect(process.env.MONGOOSE_URI);
    console.log("Data base connected ");
}

module.exports= connectDB