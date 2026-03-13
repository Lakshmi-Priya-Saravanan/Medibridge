const express = require("express")
const router = express.Router()

router.post("/register", (req, res) => {
  res.json({
    message: "Hospital registration API working"
  })
})

router.post("/login", (req, res) => {
  res.json({
    message: "Hospital login API working"
  })
})

module.exports = router