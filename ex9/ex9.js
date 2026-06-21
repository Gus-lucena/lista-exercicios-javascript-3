const agendaContatos = [
    { nome: "Marcos", telefone: "98888-1111", email: "marcos@email.com" },
    { nome: "Julia", telefone: "98888-2222", email: "julia@email.com" },
    { nome: "Fernanda", telefone: "98888-3333", email: "fernanda@email.com" }
];

console.log("--- Listagem Completa da Agenda (forEach) ---");
agendaContatos.forEach(function(contato) {
    console.log(`Nome: ${contato.nome} | Tel: ${contato.telefone} | Email: ${contato.email}`);
});

function buscarContato(nomeBuscado) {
    console.log(`\n[Busca] Procurando por: "${nomeBuscado}"`);
    let contatoEncontrado = null;

    for (let contato of agendaContatos) {
        if (contato.nome.toLowerCase() === nomeBuscado.toLowerCase()) {
            contatoEncontrado = contato;
            break; 
        }
    }

    if (contatoEncontrado) {
        console.log(`Contato Localizado! -> Tel: ${contatoEncontrado.telefone} | E-mail: ${contatoEncontrado.email}`);
    } else {
        console.log("Resultado: Contato não encontrado na base de dados.");
    }
}

buscarContato("Julia");
buscarContato("Luís");