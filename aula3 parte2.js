// atividade 02
const entrada = require('prompt-sync')({ sigint: false });

let diasAtraso = entrada("Digite a quantidade de dias em atraso: ");
diasAtraso = Number(diasAtraso);

let multa = diasAtraso * 1.50;

console.log("O valor da multa é: R$ " + multa.toFixed(2));
