// atividade 01
const entrada = require('prompt-sync')({ sigint: false });

let nomes = [];

for (let i = 0; i < 5; i++) {
    let nome = entrada("Digite o nome " + (i + 1) + ": ");
    nomes.push(nome);
}

console.log("Nomes digitados:");

for (let i = 0; i < nomes.length; i++) {
    console.log(nomes[i]);
}
