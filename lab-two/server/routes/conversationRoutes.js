const express = require('express');
const {
	listConversations,
	createConversation,
	getConversation,
	deleteConversation,
	sendMessage
} = require('../controllers/conversationController');

const router = express.Router();

router.get('/', listConversations);
router.post('/', createConversation);
router.get('/:id', getConversation);
router.delete('/:id', deleteConversation);
router.post('/:id/messages', sendMessage);

module.exports = router;