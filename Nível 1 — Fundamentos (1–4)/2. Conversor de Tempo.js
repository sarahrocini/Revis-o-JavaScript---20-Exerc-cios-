// ----- 🕒 Exercício 2 - Conversor de Tempo 🕒 ----- //

let segundo = 7450

let horas = segundo / 3600 ;
let minutos = (segundo % 3600 ) /60 ;
let segundos= segundo % 60;

console.log("horas", horas);
console.log("minutos", minutos);
console.log("segundos", segundos);