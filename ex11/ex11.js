const filaClinica = [];

function chegarPaciente(nome) {
    filaClinica.push(nome);
    console.log(`[Chegada] Paciente ${nome} entrou na fila.`);
    exibirFila();
}

function chamarProximo() {
    if (filaClinica.length > 0) {
        const proximo = filaClinica.shift();
        console.log(`[Atendimento] Chamando paciente: ${proximo}`);
    } else {
        console.log("[Aviso] A fila está vazia.");
    }
    exibirFila();
}

function exibirFila() {
    console.log("Estado da fila:", filaClinica.length > 0 ? filaClinica.join(" -> ") : "Vazia");
    console.log("-----------------------------------------");
}

console.log("--- Simulando Atendimento da Clínica ---");
chegarPaciente("Lucas");
chegarPaciente("Mariana");
chegarPaciente("Roberto");
chegarPaciente("Beatriz");
chegarPaciente("Juliana");

chamarProximo();
chamarProximo();
chamarProximo();