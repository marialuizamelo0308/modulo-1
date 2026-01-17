// atividade 04
const entrada = require('prompt-sync')({ sigint: false });

function celsiusParaFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

let celsius = entrada("Digite a temperatura em Celsius: ");
celsius = Number(celsius);

let fahrenheit = celsiusParaFahrenheit(celsius);

console.log("Temperatura em Fahrenheit: " + fahrenheit);
