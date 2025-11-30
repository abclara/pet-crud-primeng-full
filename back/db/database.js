const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./db/database.db', (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco', err.message);
    } else {
        console.log('Banco conectado');
    }
});

// Criar tabela users
console.log('Tabela users criada');
db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
    )
`);

// Criar tabela students
console.log('Tabela students criada');
db.run(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        gender TEXT,
        age TEXT,
        code TEXT
    )
`);

// Criar tabela pets
console.log('Tabela pets criada');
db.run(`
    CREATE TABLE IF NOT EXISTS pets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        gender TEXT,
        color TEXT,
        breed TEXT
    )
`);

// Criar tabela produtos
console.log('Tabela produtos criada');
db.run(`
    CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT
    )
`);

// Adicionar colunas faltantes na tabela produtos
db.run(`ALTER TABLE produtos ADD COLUMN description TEXT`, err => {
    if (err) console.log('Coluna description já existe ou erro:', err.message);
});
db.run(`ALTER TABLE produtos ADD COLUMN price REAL`, err => {
    if (err) console.log('Coluna price já existe ou erro:', err.message);
});
db.run(`ALTER TABLE produtos ADD COLUMN stock INTEGER`, err => {
    if (err) console.log('Coluna stock já existe ou erro:', err.message);
});

module.exports = db;
