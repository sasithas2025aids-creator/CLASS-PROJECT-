const express = require("express")
const cors = require("cors")


const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errorMiddleware = require("./middleware/errorhandlingmiddleware");
const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use(errorMiddleware);
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok sucess"
    })
})
app.listen(5000, () => {
    console.log("server is running on port 5000")
})
