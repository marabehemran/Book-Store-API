const mongoose = require("mongoose");

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected To mongodb");
  } catch(error) {
    console.log("Connected faild to mongodb!", error);
  }
}


module.exports=connectToDB;