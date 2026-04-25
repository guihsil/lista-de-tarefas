const TarefaRepository = require('../repositories/tarefa')

class TarefaService {
    constructor() {
        this.repository = new TarefaRepository;
    }

    async listar_tarefas() {
        const tarefa = await this.repository.listar();

        if(tarefa.length === 0) {
            console.log("Nenhuma tarefa encontrada!");
            return;
        }

        tarefa.forEach(t => {
            console.log(`ID: ${t.id}\nTarefa: ${t.nome}\nStatus: ${t.status}`);
        });
    }

    async adicionar_tarefa(nome) {
        await this.repository.adicionar(nome);
        console.log("Tarefa adicionada!");
    }

    async concluir_tarefa(id) {
        const tarefa = await this.repository.concluir(id);
        if(tarefa){
            console.log(`Tarefa com ID ${id} concluída!`);
        }else{
            console.log("Tarefa não encontrada");
        }
    }

    async remover_tarefa(id) {
        const tarefa = await this.repository.remover(id);
        if(tarefa){
            console.log(`Tarefa com ID ${id} removida!`);
        }else{
            console.log("Tarefa não encontrada");
        }
    }
}

module.exports = TarefaService;