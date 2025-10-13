// updatePassword.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const MONGO = "mongodb://localhost:27017/media_predict";
const USER_EMAIL = "doraemongiveyougadget@gmail.com"; // or use id
const NEW_PASSWORD = "NewSecurePass@123";

async function run() {
  await mongoose.connect(MONGO);
  const User = mongoose.model("User", new mongoose.Schema({}, { strict: false }), "users");

  const salt = await bcrypt.genSalt(12);
  const hash = await bcrypt.hash(NEW_PASSWORD, salt);

  const res = await User.updateOne({ email: USER_EMAIL }, { $set: { password: hash, updatedAt: new Date() }});
  console.log("Update result:", res);
  await mongoose.disconnect();
}
run().catch(err => { console.error(err); process.exit(1); });
