// ----- 🏪 Exercício 12 - Caixa da Loja 🏪 ----- //

let preco;
let quantidade = 0;
let total = 0;
let maisCaro = 0;
let maisBarato = 0;

preco = Number(prompt("Digite o preço (0 para sair):"));

while (preco != 0) {

    quantidade++;
    total = total + preco;

    if (quantidade == 1) {
        maisCaro = preco;
        maisBarato = preco;
    }

    if (preco > maisCaro) {
        maisCaro = preco;
    }

    if (preco < maisBarato) {
        maisBarato = preco;
    }

    preco = Number(prompt("Digite o preço (0 para sair):"));
}

if (quantidade > 0) {
    console.log("Quantidade:", quantidade);
    console.log("Total:", total);
    console.log("Mais caro:", maisCaro);
    console.log("Mais barato:", maisBarato);
    console.log("Média:", total / quantidade);
} else {
    console.log("Nenhum produto informado.");
}