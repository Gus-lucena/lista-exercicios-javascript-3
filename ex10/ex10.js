const historicoNavegador = [];

function visitar(pagina) {
    historicoNavegador.push(pagina);
    console.log(`[Visita] Navegou para: ${pagina}`);
    exibirPaginaAtual();
}

function voltar() {
    if (historicoNavegador.length > 1) {
        const paginaRemovida = historicoNavegador.pop();
        console.log(`\n[Voltar] Você saiu de: ${paginaRemovida}`);
        exibirPaginaAtual();
    } else if (historicoNavegador.length === 1) {
        console.log("\n[Aviso] Você está na página inicial. Não há mais páginas para voltar.");
    } else {
        console.log("\n[Erro] Histórico completamente vazio.");
    }
}

function exibirPaginaAtual() {
    if (historicoNavegador.length > 0) {
        const topo = historicoNavegador[historicoNavegador.length - 1];
        console.log(`> Página atual exibida na tela: ${topo}`);
    } else {
        console.log("> Nenhuma página carregada no momento.");
    }
}

console.log("--- Simulando Sessão de Navegação ---");
visitar("google.com");
visitar("github.com/Gus-lucena");
visitar("nobaralinux.org");
visitar("youtube.com");

voltar();
voltar();