const produtosEstoque = [
    { nome: "Monitor 24 polegadas", preco: 899.90, quantidade: 6 },
    { nome: "Mouse Gamer Sem Fio", preco: 180.00, quantidade: 20 },
    { nome: "Headset Pro", preco: 299.00, quantidade: 12 }
];

let valorTotalGeral = 0;

console.log("--- Relatório de Estoque Individual ---");
produtosEstoque.forEach(function(produto) {
    const totalProduto = produto.preco * produto.quantidade;
    valorTotalGeral += totalProduto;
    
    console.log(`Produto: ${produto.nome} | Qtd: ${produto.quantidade} | Total item: R$ ${totalProduto.toFixed(2)}`);
});

console.log("\n--- Consolidação Geral ---");
console.log(`Valor total financeiro investido em todo o estoque: R$ ${valorTotalGeral.toFixed(2)}`);