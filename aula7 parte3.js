// atividade 03
const entrada = require('prompt-sync')({ sigint: false });

function media(n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
}

let nota1 = entrada("Digite a primeira nota: ");
let nota2 = entrada("Digite a segunda nota: ");
let nota3 = entrada("Digite a terceira nota: ");

nota1 = Number(nota1);
nota2 = Number(nota2);
nota3 = Number(nota3);

let resultado = media(nota1, nota2, nota3);

console.log("A média é: " + resultado);
