const express = require('express')
const router = express.Router()
const chatController = require('../controllers/chat')

router.post('/ai', chatController.generateResponse)

module.exports = router