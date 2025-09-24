//exercício 2 - Números pares e ímpares


let pares = 0;
let impares = 0;


for (let i = 1; i <= 10; i++) {
    // Pede um número ao usuário
    let numero = parseInt(prompt(`Digite o ${i}º número inteiro:`));
    
    // Verifica se é par ou ímpar
    if (numero % 2 === 0) {
        pares++; // Incrementa se for par
    } else {
        impares++; // Incrementa se for ímpar
    }
}


console.log(`Quantidade de números pares: ${pares}`);
console.log(`Quantidade de números ímpares: ${impares}`);


