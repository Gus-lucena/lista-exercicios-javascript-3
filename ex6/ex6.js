const playlist = [
    { titulo: "Bohemian Rhapsody", artista: "Queen", duracao: 355 },
    { titulo: "Shape of You", artista: "Ed Sheeran", duracao: 233 },
    { titulo: "Hotel California", artista: "Eagles", duracao: 390 }
];

function formatarTempo(segundosTotais) {
    const minutos = Math.floor(segundosTotais / 60);
    const segundos = segundosTotais % 60;
    const segundosFormatados = segundos < 10 ? "0" + segundos : segundos;
    return `${minutos}:${segundosFormatados}`;
}

console.log("--- Lista de Músicas (for...of) ---");
for (let musica of playlist) {
    const tempoFormatado = formatarTempo(musica.duracao);
    console.log(`${musica.artista} - ${musica.titulo} (${tempoFormatado})`);
}

let duracaoTotalSegundos = 0;

playlist.forEach(function(musica) {
    duracaoTotalSegundos += musica.duracao;
});

console.log("\n--- Tempo Total da Playlist ---");
console.log(`Duração total acumulada: ${formatarTempo(duracaoTotalSegundos)}`);