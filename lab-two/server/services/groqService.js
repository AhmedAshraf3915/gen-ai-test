const Groq = require('groq-sdk');

function buildChatMessages(messages) {
	return messages.map((m) => ({
		role: m.role === 'user' ? 'user' : m.role === 'assistant' ? 'assistant' : 'system',
		content: m.content
	}));
}

async function generateAssistantReplyGroq(messages) {
	const apiKey = process.env.GROQ_API_KEY;
	if (!apiKey) {
		const e = new Error('GROQ_API_KEY is not configured');
		e.statusCode = 500;
		throw e;
	}

	const groq = new Groq({ apiKey });

	try {
		const completion = await groq.chat.completions.create({
			model: process.env.GROQ_MODEL || 'mixtral-8x7b-32768',
			messages: buildChatMessages(messages),
			max_tokens: 1024,
			temperature: 0.7
		});

		const reply = completion.choices[0]?.message?.content?.trim();
		if (!reply) {
			const err = new Error('Groq returned no text');
			err.statusCode = 502;
			throw err;
		}

		return reply;
	} catch (error) {
		if (error.statusCode) throw error;
		const err = new Error(`Groq API failed: ${error.message}`);
		err.statusCode = 502;
		throw err;
	}
}

module.exports = { generateAssistantReplyGroq };
