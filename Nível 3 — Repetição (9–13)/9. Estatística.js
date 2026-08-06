// ----- 🏆 Exercício 8 - Campeonato 🏆 ----- //


let numeros = [12, -5, 8, 0, 15, -3, 22, 7, 4, -10, 19, 2, -1, 30, 11, 6, -8, 14, 9, 3];

let soma = 0;
let quantidadePares = 0;
let quantidadeImpares = 0;
let quantidadePositivos = 0;
let quantidadeNegativos = 0;

let maior = numeros[0];
let menor = numeros[0];

for (let i = 0; i < numeros.length; i++) {
  let numeroAtual = numeros[i];

  soma = soma + numeroAtual;

  if (numeroAtual > maior) {
    maior = numeroAtual;
  }
  if (numeroAtual < menor) {
    menor = numeroAtual;
  }

  if (numeroAtual % 2 === 0) {
    quantidadePares = quantidadePares + 1;
  } else {
    quantidadeImpares = quantidadeImpares + 1;
  }

  if (numeroAtual > 0) {
    quantidadePositivos = quantidadePositivos + 1;
  } else if (numeroAtual < 0) {
    quantidadeNegativos = quantidadeNegativos + 1;
  }
}

let media = soma / numeros.length;

console.log("Soma:", soma);
console.log("Média:", media.toFixed(2));
console.log("Maior:", maior);
console.log("Menor:", menor);
console.log("Pares:", quantidadePares);
console.log("Ímpares:", quantidadeImpares);
console.log("Positivos:", quantidadePositivos);
console.log("Negativos:", quantidadeNegativos);