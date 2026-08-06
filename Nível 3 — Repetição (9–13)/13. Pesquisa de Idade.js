// ----- 👾 Exercício 13 - Pesquisa de Idade 👾 ----- //

let idades = [];
let soma = 0;
let maiores = 0;
let menores = 0;

for (let i = 0; i < 15; i++) {
    let idade = Number(prompt("Digite a idade:"));
    idades.push(idade);
    soma += idade;

    if (idade >= 18) {
        maiores++;
    } else {
        menores++;
    }
}

console.log("Maior:", Math.max(...idades));
console.log("Menor:", Math.min(...idades));
console.log("Média:", soma / 15);
console.log("Maiores de idade:", maiores);
console.log("Menores de idade:", menores);