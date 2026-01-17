// atividade 02
const entrada = require('prompt-sync')({ sigint: false });

function somar(a, b) {
    return a + b;
}

let n1 = entrada("Digite o primeiro número: ");
let n2 = entrada("Digite o segundo número: ");

n1 = Number(n1);
n2 = Number(n2);

let resultado = somar(n1, n2);

console.log("A soma é: " + resultado);
