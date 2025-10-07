const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

let MONGO_URL = "mongodb://localhost:27017/staysia";

main().then(() => {
  console.log("DB connection successful");
})
.catch((err) => {
  console.log(err);
})

async function main() {
  await mongoose.connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ ...obj, owner : "68d4e34d6268eb1374022668" }));
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
}

initDB();