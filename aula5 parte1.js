// atividade 01
const entrada = require('prompt-sync')({ sigint: false });

let N = entrada("Digite um número N: ");
N = Number(N);

for (let i = 1; i <= N; i++) {
    console.log(i);
}
