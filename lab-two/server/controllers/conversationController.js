const mongoose = require('mongoose');
const Conversation = require('../models/Conversation');
const { generateAssistantReplyGroq } = require('../services/groqService');

function summarizeTitle(prompt) {
	const cleaned = prompt.replace(/\s+/g, ' ').trim();
	if (cleaned.length <= 48) {
		return cleaned;
	}

	return `${cleaned.slice(0, 45)}...`;
}

function mapConversation(conversation) {
	return conversation.toObject({ getters: true, virtuals: false });
}

async function listConversations(req, res, next) {
	try {
		const conversations = await Conversation.find()
			.select('title lastMessagePreview createdAt updatedAt')
			.sort({ updatedAt: -1 });

		res.json({ conversations });
	} catch (error) {
		next(error);
	}
}

async function createConversation(req, res, next) {
	try {
		const title = req.body?.title?.trim() || 'New chat';
		const conversation = await Conversation.create({ title });
		res.status(201).json({ conversation: mapConversation(conversation) });
	} catch (error) {
		next(error);
	}
}

async function getConversation(req, res, next) {
	try {
		const { id } = req.params;
		if (!mongoose.isValidObjectId(id)) {
			return res.status(400).json({ error: 'Invalid conversation id' });
		}

		const conversation = await Conversation.findById(id);
		if (!conversation) {
			return res.status(404).json({ error: 'Conversation not found' });
		}

		res.json({ conversation: mapConversation(conversation) });
	} catch (error) {
		next(error);
	}
}

async function deleteConversation(req, res, next) {
	try {
		const { id } = req.params;
		if (!mongoose.isValidObjectId(id)) {
			return res.status(400).json({ error: 'Invalid conversation id' });
		}

		const deleted = await Conversation.findByIdAndDelete(id);
		if (!deleted) {
			return res.status(404).json({ error: 'Conversation not found' });
		}

		res.json({ ok: true });
	} catch (error) {
		next(error);
	}
}

async function sendMessage(req, res, next) {
	try {
		const { id } = req.params;
		const message = req.body?.message?.trim();

		if (!mongoose.isValidObjectId(id)) {
			return res.status(400).json({ error: 'Invalid conversation id' });
		}

		if (!message) {
			return res.status(400).json({ error: 'Message cannot be empty' });
		}

		const conversation = await Conversation.findById(id);
		if (!conversation) {
			return res.status(404).json({ error: 'Conversation not found' });
		}

		conversation.messages.push({ role: 'user', content: message });

		let assistantReply;
		assistantReply = await generateAssistantReplyGroq(conversation.messages.map(({ role, content }) => ({ role, content })));

		conversation.messages.push({ role: 'assistant', content: assistantReply });
		conversation.lastMessagePreview = assistantReply.slice(0, 120);

		if (conversation.title === 'New chat') {
			conversation.title = summarizeTitle(message) || 'New chat';
		}

		await conversation.save();

		res.json({ conversation: mapConversation(conversation) });
	} catch (error) {
		next(error);
	}
}

module.exports = {
	listConversations,
	createConversation,
	getConversation,
	deleteConversation,
	sendMessage
};