const funcionario = {
    nome: "Carlos Andrade",
    cargo: "Desenvolvedor Full Stack",
    salario: 4500.00,
    anosExperiencia: 4
};

console.log("--- Dados do Funcionário ---");
for (let dado in funcionario) {
    console.log(`${dado}: ${funcionario[dado]}`);
}

let percentualBonus = 0;
const anos = funcionario.anosExperiencia;

if (anos <= 2) {
    percentualBonus = 0.05; 
} else if (anos >= 3 && anos <= 5) {
    percentualBonus = 0.10; 
} else {
    percentualBonus = 0.15; 
}

const valorBonus = funcionario.salario * percentualBonus;

console.log("\n--- Cálculo do Bônus Anual ---");
console.log(`Tempo de casa: ${anos} anos`);
console.log(`Percentual de bônus aplicado: ${percentualBonus * 100}%`);
console.log(`Valor do bônus: R$ ${valorBonus.toFixed(2)}`);