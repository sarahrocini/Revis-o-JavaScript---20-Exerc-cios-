// ----- 🐦 Exercício 5 - Maior de Três 🐦 ----- //

let num1 = ("Digite o primeiro número:");
let num2 = ("Digite o segundo número:");
let num3 = ("Digite o terceiro número:");

let maior;
let menor;
let meio;


if (num1 >= num2) {
    if (num1 >= num3) {
        maior = num1;
    } else {
        maior = num3;
    }
} else {
    if (num2 >= num3) {
        maior = num2;
    } else {
        maior = num3;
    }
}


if (num1 <= num2) {
    if (num1 <= num3) {
        menor = num1;
    } else {
        menor = num3;
    }
} else {
    if (num2 <= num3) {
        menor = num2;
    } else {
        menor = num3;
    }
}


meio = (num1 + num2 + num3) - maior - menor;


console.log("Maior: " + maior);
console.log("Menor: " + menor);
console.log("Número do meio: " + meio);