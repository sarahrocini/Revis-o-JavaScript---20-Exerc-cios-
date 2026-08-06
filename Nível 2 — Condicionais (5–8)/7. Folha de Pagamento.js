// ----- 💗 Exercício 7 - Folha de Pagamento 💗 ----- //

let horasTrabalhadas = 20;
let valorHora = 30;

let salarioBruto = horasTrabalhadas * valorHora;

let INSS = salarioBruto * 0.08;
let valeTransporte = salarioBruto * 0.06;
let impostodeRenda = salarioBruto * 0.075;

let totalDescontos = 0;
totalDescontos = INSS + valeTransporte + impostodeRenda;

console.log("---- FOLHA DE PAGAMENTO ----");
console.log("Salário Bruto: R$", salarioBruto);
console.log("Desconto INSS: R$", INSS);
console.log("Desconto Vale Transporte: R$", valeTransporte);
console.log("Desconto IR: R$", impostodeRenda);
console.log("Salário Líquido: R$", salarioBruto - totalDescontos);