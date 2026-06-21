const alunos = [
    { nome: "Gustavo", nota: 8.5 },
    { nome: "Beatriz", nota: 6.0 },
    { nome: "Thiago", nota: 4.2 },
    { nome: "Mariana", nota: 9.0 },
    { nome: "Rodrigo", nota: 5.5 },
    { nome: "Ana", nota: 3.0 }
];

console.log("--- Classificação dos Alunos (for...of) ---");
for (let aluno of alunos) {
    let situacao = "";
    if (aluno.nota >= 7.0) {
        situacao = "Aprovado";
    } else if (aluno.nota >= 5.0 && aluno.nota < 7.0) {
        situacao = "Recuperação";
    } else {
        situacao = "Reprovado";
    }
    console.log(`${aluno.nome} - Nota: ${aluno.nota} | Situação: ${situacao}`);
}

let somaAprovados = 0, qtdAprovados = 0;
let somaReprovados = 0, qtdReprovados = 0;

alunos.forEach(function(aluno) {
    if (aluno.nota >= 7.0) {
        somaAprovados += aluno.nota;
        qtdAprovados++;
    } else if (aluno.nota < 5.0) { 
        somaReprovados += aluno.nota;
        qtdReprovados++;
    }
});

const mediaAprovados = qtdAprovados > 0 ? (somaAprovados / qtdAprovados).toFixed(2) : 0;
const mediaReprovados = qtdReprovados > 0 ? (somaReprovados / qtdReprovados).toFixed(2) : 0;

console.log("\n--- Estatísticas das Médias (forEach) ---");
console.log(`Média das notas dos alunos Aprovados: ${mediaAprovados}`);
console.log(`Média das notas dos alunos Reprovados: ${mediaReprovados}`);