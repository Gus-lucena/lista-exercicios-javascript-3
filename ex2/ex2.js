const heroi = { nome: "Arthur", vida: 120, ataque: 35, defesa: 20 };
const vilao = { nome: "Malakor", vida: 150, ataque: 30, defesa: 15 };

console.log("--- Atributos dos Personagens ---");
for (let atributo in heroi) {
    if (atributo !== "nome") {
        console.log(`${atributo.toUpperCase()} -> ${heroi.nome}: ${heroi[atributo]} | ${vilao.nome}: ${vilao[atributo]}`);
    }
}

const poderHeroi = heroi.vida + heroi.ataque + heroi.defesa;
const poderVilao = vilao.vida + vilao.ataque + vilao.defesa;

console.log("\n--- Resultado do Poder Total ---");
console.log(`${heroi.nome}: ${poderHeroi} pontos`);
console.log(`${vilao.nome}: ${poderVilao} pontos`);

if (poderHeroi > poderVilao) {
    console.log(`O vencedor em poder total é: ${heroi.nome}!`);
} else if (poderVilao > poderHeroi) {
    console.log(`O vencedor em poder total é: ${vilao.nome}!`);
} else {
    console.log("Houve um empate técnico no poder total!");
}