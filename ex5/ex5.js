const orcamentoMensal = {
    alimentacao: { planejado: 600, gasto: 580 },
    transporte: { planejado: 250, gasto: 290 },
    lazer: { planejado: 200, gasto: 250 },
    saude: { planejado: 150, gasto: 100 }
};

let totalPlanejado = 0;
let totalGasto = 0;

console.log("--- Análise por Categoria ---");
for (let categoria in orcamentoMensal) {
    const dados = orcamentoMensal[categoria];
    
    totalPlanejado += dados.planejado;
    totalGasto += dados.gasto;
    
    if (dados.gasto <= dados.planejado) {
        console.log(`[DENTRO] ${categoria}: Gasto R$ ${dados.gasto} (Planejado: R$ ${dados.planejado})`);
    } else {
        const diferenca = dados.gasto - dados.planejado;
        console.log(`[ESTOURADO] ${categoria}: Gasto R$ ${dados.gasto} superou o planejado em R$ ${diferenca}`);
    }
}

const saldoGeral = totalPlanejado - totalGasto;

console.log("\n--- Resumo Geral do Mês ---");
console.log(`Total Planejado: R$ ${totalPlanejado}`);
console.log(`Total Gasto: R$ ${totalGasto}`);
if (saldoGeral >= 0) {
    console.log(`Saldo Geral Positivo: Sobrou R$ ${saldoGeral.toFixed(2)}`);
} else {
    console.log(`Saldo Geral Negativo: Você terminou o mês devendo R$ ${Math.abs(saldoGeral).toFixed(2)}`);
}