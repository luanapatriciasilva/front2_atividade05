//exercício 1 - População

let populacaoA = 80000;
let populacaoB = 200000;
const taxaCrescimentoA = 0.03; // 3%
const taxaCrescimentoB = 0.015; // 1.5%
let anos = 0;


while (populacaoA < populacaoB) {
    // Calcula o crescimento anual
    populacaoA = populacaoA * (1 + taxaCrescimentoA);
    populacaoB = populacaoB * (1 + taxaCrescimentoB);
    anos++; // Incrementa o contador de anos
}

console.log(`Serão necessários ${anos} anos para a população de A ultrapassar ou igualar a de B.`);
console.log(`População final de A: ${populacaoA.toFixed(0)}`);
console.log(`População final de B: ${populacaoB.toFixed(0)}`);
