// Exercício 4: Cálculo de Salário com Aumentos Anuais

console.log("--- Calculando Salário (Versão 1) ---");

let salario = 1000.00;
let percentualAumento = 0.0015; // 0.15%

const anoAtual = new Date().getFullYear(); 

console.log(`Salário inicial em 1995: R$ ${salario.toFixed(2)}`);

for (let ano = 1996; ano <= anoAtual; ano++) {
  
  const aumento = salario * percentualAumento;
  
  salario += aumento; 
  
  console.log(`Ano: ${ano} | Percentual: ${(percentualAumento * 100).toFixed(4)}% | Aumento: R$ ${aumento.toFixed(2)} | Salário Atualizado: R$ ${salario.toFixed(2)}`);
  
  percentualAumento *= 2; 
}

const salarioFormatado = salario.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

console.log("-----------------------------------------");
alert(`O salário atual do funcionário em ${anoAtual} é de: ${salarioFormatado}`);
console.log(`RESULTADO FINAL: O salário em ${anoAtual} é de ${salarioFormatado}`);