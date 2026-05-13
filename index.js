const express = require('express');
const cors = require('cors');
const noteController = require('./controllers/Controller');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Jalur API (Endpoint)
app.get('/api/notes', noteController.getNotes);
app.post('/api/notes', noteController.createNote);
app.put('/api/notes/:id', noteController.updateNote);
app.delete('/api/notes/:id', noteController.deleteNote);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server lari di port ${PORT}`));