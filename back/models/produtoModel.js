const db = require('../db/database')

// Pegar produto pelo ID
function findProdutoById(id, callback) {
    db.get('SELECT * FROM produtos WHERE id = ?', [id], (err, row) => {
        callback(err, row)
    })
}

// Pegar todos os produtos
function getProdutos(callback) {
    db.all('SELECT * FROM produtos', [], (err, rows) => {
        callback(err, rows)
    })
}

// Criar um novo produto
function createProduto(name, description, price, stock, callback) {
    console.log('Salvando no banco:', { name, description, price, stock })

    db.run(
        'INSERT INTO produtos (name, description, price, stock) VALUES (?, ?, ?, ?)',
        [name, description, price, stock],
        function (err) { // usar function() para ter acesso a this.lastID
            if (err) {
                console.error('Erro ao inserir produto:', err.message)
                return callback(err)
            }

            const newProduto = {
                id: this.lastID,
                name,
                description,
                price,
                stock
            }
            callback(null, newProduto)
        }
    )
}

// Atualizar produto
function updateProduto(id, name, description, price, stock, callback) {
    db.run(
        'UPDATE produtos SET name = ?, description = ?, price = ?, stock = ? WHERE id = ?',
        [name, description, price, stock, id],
        function (err) {
            if (err) {
                console.error('Erro ao atualizar produto:', err.message)
                return callback(err)
            }

            // opcional: retornar o produto atualizado
            const updatedProduto = { id, name, description, price, stock }
            callback(null, updatedProduto)
        }
    )
}

// Deletar produto
function deleteProduto(id, callback) {
    db.run('DELETE FROM produtos WHERE id = ?', [id], function (err) {
        if (err) {
            console.error('Erro ao deletar produto:', err.message)
            return callback(err)
        }

        callback(null)
    })
}

// Exportar funções
module.exports = {
    findProdutoById,
    getProdutos,
    createProduto,
    updateProduto,
    deleteProduto
}
