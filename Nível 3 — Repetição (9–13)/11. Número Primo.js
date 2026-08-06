// ----- 🖼️ Exercício 11 - Número Primo 🖼️ ----- //

let numero = Number(prompt("Digite um número:"));

let primo = true;
let divisoes = 0;

for (let i = 2; i < numero; i++) {
    divisoes++;

    if (numero % i == 0) {
        primo = false;
    }
}

if (numero < 2) {
    primo = false;
}

if (primo) {
    console.log("É primo");
} else {
    console.log("Não é primo");
}

console.log("Divisões feitas:", divisoes);