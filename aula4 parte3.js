// atividade 03
const entrada = require('prompt-sync')({ sigint: false });

let peso = entrada("Digite seu peso (em kg): ");
let altura = entrada("Digite sua altura (em metros): ");

peso = Number(peso);
altura = Number(altura);

let imc = peso / (altura * altura);

console.log("IMC: " + imc.toFixed(2));

if (imc < 18.5) {
    console.log("Classificação: Abaixo do peso");
} else if (imc >= 18.5 && imc < 25) {
    console.log("Classificação: Peso normal");
} else if (imc >= 25 && imc < 30) {
    console.log("Classificação: Sobrepeso");
} else if (imc >= 30 && imc < 35) {
    console.log("Classificação: Obesidade grau 1");
} else if (imc >= 35 && imc < 40) {
    console.log("Classificação: Obesidade grau 2");
} else {
    console.log("Classificação: Obesidade grau 3");
}
