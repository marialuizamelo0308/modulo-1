// atividade 03
const entrada = require('prompt-sync')({ sigint: false });

let contaAgua = entrada("Digite o valor da conta de água: ");
let contaEnergia = entrada("Digite o valor da conta de energia: ");
let quantidadeAptos = entrada("Digite a quantidade de apartamentos: ");

contaAgua = Number(contaAgua);
contaEnergia = Number(contaEnergia);
quantidadeAptos = Number(quantidadeAptos);

let total = contaAgua + contaEnergia;
let valorPorApartamento = total / quantidadeAptos;

console.log("Cada apartamento deverá pagar: R$ " + valorPorApartamento.toFixed(2));
