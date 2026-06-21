class ListaLigada {
    constructor() {
        this.head = null;
    }

    adicionar(tarefa) {
        const novoNo = { valor: tarefa, proximo: null };
        if (!this.head) {
            this.head = novoNo;
        } else {
            let atual = this.head;
            while (atual.proximo) {
                atual = atual.proximo;
            }
            atual.proximo = novoNo;
        }
    }

    remover(tarefa) {
        if (!this.head) return;

        if (this.head.valor === tarefa) {
            this.head = this.head.proximo;
            return;
        }

        let atual = this.head;
        while (atual.proximo && atual.proximo.valor !== tarefa) {
            atual = atual.proximo;
        }

        if (atual.proximo) {
            atual.proximo = atual.proximo.proximo;
        }
    }

    exibir() {
        if (!this.head) {
            console.log("A lista está vazia.");
            return;
        }
        let atual = this.head;
        const elementos = [];
        while (atual) {
            elementos.push(atual.valor);
            atual = atual.proximo;
        }
        console.log(elementos.join(" -> "));
    }
}

const gerenciadorTarefas = new ListaLigada();

console.log("--- Gerenciador de Tarefas ---");
gerenciadorTarefas.adicionar("Estudar JavaScript");
gerenciadorTarefas.adicionar("Criar repositório no GitHub");
gerenciadorTarefas.adicionar("Enviar lista do +praTI");
gerenciadorTarefas.adicionar("Fazer exercícios físicos");

console.log("\n--- Lista ANTES da remoção ---");
gerenciadorTarefas.exibir();

console.log("\n--- Removendo tarefa: 'Criar repositório no GitHub' ---");
gerenciadorTarefas.remover("Criar repositório no GitHub");

console.log("\n--- Lista DEPOIS da remoção ---");
gerenciadorTarefas.exibir();