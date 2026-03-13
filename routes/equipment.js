const express = require("express")
const router = express.Router()

router.get("/", (req, res) => {
  res.json({
    message: "Equipment list API working"
  })
})

router.post("/add", (req, res) => {
  res.json({
    message: "Add equipment API working"
  })
})

module.exports = router