// ----- 💳 Exercício 4 - Caixa Eletrônico 💳 ----- //

let valor =("Digite um valor ");


let nota200 = 0;
while (valor >= 200) {
    nota200 = nota200 + 1;
    valor = valor - 200;
}

let nota100 = 0;
while (valor >= 100) {
    nota100 = nota100 + 1;
    valor = valor - 100;
}

let nota50 = 0;
while (valor >= 50) {
    nota50 = nota50 + 1;
    valor = valor - 50;
}

let nota20 = 0;
while (valor >= 20) {
    nota20 = nota20 + 1;
    valor = valor - 20;
}

let nota10 = 0;
while (valor >= 10) {
    nota10 = nota10 + 1;
    valor = valor - 10;
}

let nota5 = 0;
while (valor >= 5) {
    nota5 = nota5 + 1;
    valor = valor - 5;
}

let nota2 = 0;
while (valor >= 2) {
    nota2 = nota2 + 1;
    valor = valor - 2;
}

let nota1 = valor;

console.log ("Notas de 200: " + Notas200);
console.log ("Notas de 100: " + Notas100);
console.log ("Notas de 50: " + Notas50);
console.log ("Notas de 20: " + Notas20);
console.log ("Notas de 10: " + Notas10);
console.log ("Notas de 5: " + Notas5);
console.log ("Notas de 2: " + Notas2);
console.log ("Notas de 1: " + Notas1);