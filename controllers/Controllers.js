const Note = require('../models/Models');

exports.getNotes = async (req, res) => {
    try {
        const [notes] = await Note.getAll();
        res.json({ message: "Berhasil mengambil data", data: notes });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createNote = async (req, res) => {
    try {
        const { judul, isi } = req.body;
        await Note.create(judul, isi);
        res.status(201).json({ message: "Catatan ditambahkan" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateNote = async (req, res) => {
    try {
        const { judul, isi } = req.body;
        await Note.update(req.params.id, judul, isi);
        res.json({ message: "Catatan diperbarui" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        await Note.delete(req.params.id);
        res.json({ message: "Catatan dihapus" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};