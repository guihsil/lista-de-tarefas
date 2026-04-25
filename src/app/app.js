const prompt = require('prompt-sync')();
const TarefaService = require('../services/TarefaService');

class App {
    constructor() {
        this.tarefaService = new TarefaService();
    }

    async iniciar() {
        while(true){
            console.log("Escolha uma opção\n1 - Listar Tarefas\n2 - Adicionar Tarefa\n3 - Concluir Tarefa\n4 - Remover Tarefa\n5 - Sair");
            let escolha = prompt("Escolha: ");

            switch(escolha){
                case "1":
                    console.clear();
                    await this.tarefaService.listar_tarefas();
                    console.log("\n");
                    break;
                case "2":
                    console.clear();
                    let tarefa = prompt("Informe a Tarefa: ");
                    await this.tarefaService.adicionar_tarefa(tarefa);
                    console.log("\n");
                    break;
                case "3":
                    console.clear();
                    let id1 = prompt("Informe o ID da Tarefa: ");
                    await this.tarefaService.concluir_tarefa(id1);
                    console.log("\n");
                    break;
                case "4":
                    console.clear();
                    let id2 = prompt("Informe o ID da Tarefa: ");
                    await this.tarefaService.remover_tarefa(id2);
                    console.log("\n");
                    break;
                case "5":
                    console.clear();
                    console.log("Saindo...");
                    console.log("\n");
                    return;
                default:
                    console.clear();
                    console.log("Opção Inválida!");
                    console.log("\n");
            }
        }
    }
}

module.exports = App;