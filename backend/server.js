require('dotenv').config()
const express = require("express")
const cors = require("cors")
const path = require("path")
const connectDB = require("./config/db")
const app = express()
const authRoutes = require("./routes/authRoutes")
const incomeRoutes = require("./routes/incomeRoutes")
const expenseRoutes = require("./routes/expenseRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes")

// If you have multiple frontend URLs
const allowedOrigins = [
    process.env.CLIENT_URL, // your main frontend URL
    "https://mern-expense-tracker-green.vercel.app", // new deployment
    "https://mern-expense-tracker-hwfrits6f-anirban-deys-projects-dc0281bd.vercel.app" // old deployment
]

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("CORS not allowed"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use(express.json())
connectDB()

app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/income", incomeRoutes)
app.use("/api/v1/expense", expenseRoutes)
app.use("/api/v1/dashboard", dashboardRoutes)
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
