// atividade 03
const entrada = require('prompt-sync')({ sigint: false });

let nomes = [];

for (let i = 0; i < 3; i++) {
    let nome = entrada("Digite o nome " + (i + 1) + ": ");
    nomes.push(nome);
}

console.log("Nomes na ordem inversa:");

for (let i = nomes.length - 1; i >= 0; i--) {
    console.log(nomes[i]);
}
