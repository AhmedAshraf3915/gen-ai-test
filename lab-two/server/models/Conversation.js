const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
	{
		role: {
			type: String,
			enum: ['system', 'user', 'assistant'],
			required: true
		},
		content: {
			type: String,
			required: true,
			trim: true
		},
		createdAt: {
			type: Date,
			default: Date.now
		}
	},
	{ _id: false }
);

const conversationSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			default: 'New chat',
			trim: true
		},
		lastMessagePreview: {
			type: String,
			default: ''
		},
		messages: {
			type: [messageSchema],
			default: []
		}
	},
	{
		timestamps: true,
		versionKey: false
	}
);

module.exports = mongoose.model('Conversation', conversationSchema);