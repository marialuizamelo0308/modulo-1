// atividade 01
const entrada = require('prompt-sync')({ sigint: false });

let numero = entrada("Digite um número: ");
numero = Number(numero);

if (numero % 2 === 0) {
    console.log("O número é par");
} else {
    console.log("O número é ímpar");
}
