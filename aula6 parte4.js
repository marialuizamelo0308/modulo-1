// atividade 04
const entrada = require('prompt-sync')({ sigint: false });

let quantidade = entrada("Quantos números deseja digitar? ");
quantidade = Number(quantidade);

let numeros = [];
let maior;

for (let i = 0; i < quantidade; i++) {
    let numero = entrada("Digite o número " + (i + 1) + ": ");
    numero = Number(numero);

    numeros.push(numero);

    if (i === 0 || numero > maior) {
        maior = numero;
    }
}

console.log("O maior número digitado foi: " + maior);
