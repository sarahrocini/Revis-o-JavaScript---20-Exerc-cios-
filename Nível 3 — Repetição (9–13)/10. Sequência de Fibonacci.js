// ----- 🎀 Exercício 10 - Sequência de Fibonacci 🎀 ----- //
let a = 0;
let b = 1;
let c;

for (let i = 1; i <= 30; i++) {
    console.log(a);

    c = a + b;
    a = b;
    b = c;
}