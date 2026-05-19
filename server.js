const express = require('express');
const app = express();

app.use(express.json());

app.use('/livros', require('./routes/livros'));
app.use('/alunos', require('./routes/alunos'));
app.use('/emprestimos', require('./routes/emprestimos'));

app.get('/', (req, res) => {
    res.send('Servidor no ar');
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});