const sqlite3 = require('sqlite3').verbose();

// Cria ou abre o banco
const db = new sqlite3.Database('banco.db');

// Cria a tabela produtos
db.run(`
CREATE TABLE IF NOT EXISTS produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    preco REAL
)
`);

insert IntersectionObserver

get * f

console.log("Banco e tabela criados!");

db.close();