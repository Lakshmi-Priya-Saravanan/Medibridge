const authRoutes = require("./routes/auth")
const express = require("express")
const cors = require("cors")
const requestRoutes = require("./routes/request")
const equipmentRoutes = require("./routes/equipment")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/request", requestRoutes)
app.use("/api/equipment", equipmentRoutes)

app.get("/", (req, res) => {
  res.send("MediBridge Backend Running")
})

const PORT = process.env.PORT || 5000

app.use("/api/auth", authRoutes)

app.listen(PORT, () => {
  console.log("Server running on port " + PORT)
})