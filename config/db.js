const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/hasanbook", {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log("MongoDB bağlandı 🔥");
  } catch (err) {
    console.error("MongoDB hata:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;