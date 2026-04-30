require('dotenv').config();

const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const conversationRoutes = require('./routes/conversationRoutes');

const app = express();
const port = process.env.PORT || 5001;
const clientBuildPath = path.join(__dirname, '..', 'dist');

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
	res.json({ ok: true, status: 'up' });
});

app.use('/api/conversations', conversationRoutes);

if (fs.existsSync(clientBuildPath)) {
	app.use(express.static(clientBuildPath));
	app.get('*', (req, res, next) => {
		if (req.path.startsWith('/api')) {
			return next();
		}

		res.sendFile(path.join(clientBuildPath, 'index.html'));
	});
}

app.use((error, req, res, next) => {
	const statusCode = error.statusCode || 500;
	const message = error.message || 'Server error';
	res.status(statusCode).json({ error: message });
});

async function startServer() {
	const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chatgpt_clone';

	await connectDB(mongoUri);
	app.listen(port, () => {
		console.log(`Server running on http://localhost:${port}`);
	});
}

startServer().catch((error) => {
	console.error('Failed to start server:', error.message);
	process.exit(1);
});