const produto = {
    nome: "Teclado Mecânico RGB",
    preco: 350.00,
    categoria: "Periféricos",
    quantidadeEstoque: 15
};

console.log("--- Propriedades do Produto ---");
for (let propriedade in produto) {
    console.log(`${propriedade}: ${produto[propriedade]}`);
}

console.log("\n--- Aplicando Desconto ---");
produto.desconto = 0.10; 

const precoFinal = produto.preco * (1 - produto.desconto);

console.log(`Preço original: R$ ${produto.preco.toFixed(2)}`);
console.log(`Desconto aplicado: ${produto.desconto * 100}%`);
console.log(`Preço final com desconto: R$ ${precoFinal.toFixed(2)}`);