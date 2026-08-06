// ----- 📐 Exercício 6 - Triângulos 📐 ----- //

exercicio 6
let lado1 = ("Digite o primeiro lado:");
let lado2 = ("Digite o segundo lado:");
let lado3 = ("Digite o terceiro lado:");

if (lado1 + lado2 <= lado3) {
    console.log("Não forma triângulo");
}
else if (lado1 + lado3 <= lado2) {
    console.log("Não forma triângulo");
}
else if (lado2 + lado3 <= lado1) {
    console.log("Não forma triângulo");
}
else {
    if (lado1 == lado2) {
        if (lado2 == lado3) {
            console.log("Equilátero");
        }
        else {
            console.log("Isósceles");
        }
    }
    else {
        if (lado1 == lado3) {
            console.log("Isósceles");
        }
        else {
            if (lado2 == lado3) {
                console.log("Isósceles");
            }
            else {
                console.log("Escaleno");
            }
        }
    }
}