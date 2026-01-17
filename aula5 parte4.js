// atividade 04
const entrada = require('prompt-sync')({ sigint: false });

let contador = 0;
let numero;

for (;;) { // loop infinito
    numero = entrada("Digite um número (0 para parar): ");
    numero = Number(numero);

    if (numero === 0) {
        break; // encerra o loop
    }

    contador++;
}

console.log("Quantidade de números digitados: " + contador);
