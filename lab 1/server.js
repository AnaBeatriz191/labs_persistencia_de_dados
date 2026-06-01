const express = require('express');

const app = express();

let produtos = [];

/*
LAB 1 - Investigação

Os produtos são armazenados em um array na memória RAM.
Ao reiniciar o servidor, todos os dados são perdidos.
Isso demonstra a necessidade de persistência de dados.
*/

// Cadastrar produto
// Exemplo: /add/Notebook/3500
app.get('/add/:nome/:preco', (req, res) => {
    const { nome, preco } = req.params;

    produtos.push({
        nome,
        preco
    });

    res.send(`Produto "${nome}" cadastrado por R$ ${preco}`);
});

// Buscar produto pelo nome
// Exemplo: /buscar/Notebook
app.get('/buscar/:nome', (req, res) => {
    const nomeBuscado = req.params.nome;

    const produto = produtos.find(
        p => p.nome.toLowerCase() === nomeBuscado.toLowerCase()
    );

    if (produto) {
        res.send(
            `Produto encontrado: ${produto.nome} - R$ ${produto.preco}`
        );
    } else {
        res.send('Produto não encontrado.');
    }
});

// Listar todos os produtos
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});