const mongoose = require("mongoose")


async function connectDB() {
    try {
        await mongoose.connect(process.env.DB_URI).then(() => console.log("DB connected successfully")).catch((error) => console.log(error.message))
    } catch (error) {
        console.log("Error connecting while DB")
    }
}

module.exports = { connectDB }