const db = require('mysql2/promise');
const Tarefa = require('../models/tarefa');

const connection = db.createPool({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'pwebi',
    database: 'pwebi'
});

class TarefaRepository {
    constructor() {

    }

    async listar() {
        const [tarefas] = await connection.query('SELECT * FROM tarefa');
        return tarefas;
    }

    async adicionar(nome) {
        const input_script = 'INSERT INTO tarefa(nome, status) VALUES (?, ?)';
        await connection.query(input_script, [nome, "Em Aberto"]);
    }

    async remover(id) {
        const input_script = 'DELETE FROM tarefa WHERE id = ?';
        const [result] = await connection.query(input_script, [id]);
        
        if (result.affectedRows > 0) {
            return true; 
        }
        return false;
    }

    async concluir(id) {
        const tarefa_input = 'UPDATE tarefa SET status = ? WHERE id = ?';
        const [result] = await connection.query(tarefa_input, ["Concluido", id]);
        if (result.affectedRows > 0) {
            return true;
        }
        return false;
    }
}

module.exports = TarefaRepository;