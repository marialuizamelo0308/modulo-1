// atividade 02
const entrada = require('prompt-sync')({ sigint: false });

let numeros = [];
let soma = 0;

for (let i = 0; i < 4; i++) {
    let numero = entrada("Digite o número " + (i + 1) + ": ");
    numero = Number(numero);

    numeros.push(numero);
    soma += numero;
}

let media = soma / numeros.length;

console.log("A média dos valores é: " + media);
