const express = require("express")
const router = express.Router()

router.post("/create", (req, res) => {
  res.json({
    message: "Equipment request API working"
  })
})

router.get("/", (req, res) => {
  res.json({
    message: "View requests API working"
  })
})

module.exports = router