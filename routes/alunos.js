const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
    const [alunos] = await db.query('SELECT * FROM alunos');
    res.json(alunos);
});

router.post('/', async (req, res) => {
    const { nome, matricula, turma } = req.body;

    await db.query(
        'INSERT INTO alunos (nome, matricula, turma) VALUES (?, ?, ?)',
        [nome, matricula, turma]
    );

    res.send('Aluno cadastrado');
});

module.exports = router;