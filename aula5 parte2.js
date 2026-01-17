// atividade 02
const entrada = require('prompt-sync')({ sigint: false });

let numero = entrada("Digite um número para ver a tabuada: ");
numero = Number(numero);

for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
}
