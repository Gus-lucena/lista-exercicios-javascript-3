const inventario = {
    espada: 1,
    poção: 5,
    escudo: 2
};

console.log("--- Inventário Inicial ---");
for (let item in inventario) {
    console.log(`- ${item}: ${inventario[item]} unidades`);
}

function usarItem(nomeItem) {
    console.log(`\n[Ação] Tentando usar o item: ${nomeItem}`);
    
    if (inventario[nomeItem] !== undefined) {
        if (inventario[nomeItem] > 0) {
            inventario[nomeItem] -= 1; 
            console.log(`Sucesso! Você usou 1 ${nomeItem}. Quantidade restante: ${inventario[nomeItem]}`);
        } else {
            console.log(`Falha: O item "${nomeItem}" está esgotado!`);
        }
    } else {
        console.log("Erro: Esse item não existe no seu inventário.");
    }
}

usarItem("poção");  
usarItem("espada"); 
usarItem("espada");