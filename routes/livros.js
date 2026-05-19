const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
    const [livros] = await db.query('SELECT * FROM livros');
    res.json(livros);
});

router.post('/', async (req, res) => {
    const { titulo, autor } = req.body;
    await db.query(
        'INSERT INTO livros (titulo, autor) VALUES (?, ?)',
        [titulo, autor]
    );
    res.send('Livro cadastrado');
});

router.put('/:id', async (req, res) => {
    const { titulo, autor } = req.body;
    await db.query(
        'UPDATE livros SET titulo=?, autor=? WHERE id=?',
        [titulo, autor, req.params.id]
    );
    res.send('Livro atualizado');
});

router.delete('/:id', async (req, res) => {
    await db.query('DELETE FROM livros WHERE id=?', [req.params.id]);
    res.send('Livro removido');
});

module.exports = router;