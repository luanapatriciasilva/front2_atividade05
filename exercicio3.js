//exercício 3 - Números primos

let N = parseInt(prompt("Digite a quantidade de números:"));
let soma = 0;
let menor, maior;


if (N > 0) {
    
    let primeiro = parseInt(prompt("Digite o 1º número:"));
    soma = primeiro;
    menor = primeiro;
    maior = primeiro;

  
    for (let i = 2; i <= N; i++) {
        let numero = parseInt(prompt(`Digite o ${i}º número:`));
        soma += numero; // Adiciona à soma
        if (numero < menor) menor = numero; // Atualiza o menor
        if (numero > maior) maior = numero; // Atualiza o maior
    }

    
    console.log(`Menor valor: ${menor}`);
    console.log(`Maior valor: ${maior}`);
    console.log(`Soma dos valores: ${soma}`);
} else {
    console.log("A quantidade deve ser maior que 0.");
}





