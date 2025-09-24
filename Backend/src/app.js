const express = require("express")
const app = express()
const { connectDB } = require("./config/db")
const morgan = require("morgan")
const cors = require("cors")
const helmet = require("helmet")
require("dotenv").config()

connectDB()


app.use(morgan('dev'))
app.use(cors())
app.use(helmet())
app.use(express.json())



module.exports = { app }