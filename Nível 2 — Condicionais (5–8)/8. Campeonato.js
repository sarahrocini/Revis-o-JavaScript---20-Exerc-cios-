// ----- 🏆 Exercício 8 - Campeonato 🏆 ----- //


let vitorias = 10;
let empates = 4;
let derrotas = 2;

let totalJogos = vitorias + empates + derrotas;
let pontuacao = (vitorias * 3) + (empates * 1);
let pontosPossiveis = totalJogos * 3;

let aproveitamento = 0;

if (pontosPossiveis > 0) {
  aproveitamento = (pontuacao / pontosPossiveis) * 100;
}

let desempenho = "";

if (aproveitamento >= 70) {
  desempenho = "Excelente";
} else if (aproveitamento >= 50) {
  desempenho = "Bom";
} else if (aproveitamento >= 30) {
  desempenho = "Regular";
} else {
  desempenho = "Péssimo";
}

console.log("---- DESEMPENHO NO CAMPEONATO ----");
console.log("Jogos Disputados:", totalJogos);
console.log("Pontuação Total:", pontuacao, "pontos");
console.log("Aproveitamento:", aproveitamento.toFixed(2) + "%");
console.log("Classificação:", desempenho);