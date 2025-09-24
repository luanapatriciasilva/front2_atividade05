// VERSÃO 2: SALÁRIO INICIAL INFORMADO PELO USUÁRIO

console.log("\n--- Calculando Salário (Versão 2) ---");

let salarioInicialInput;

while (true) {
  salarioInicialInput = prompt("Digite o salário inicial do funcionário:");
  
  if (salarioInicialInput === null) {
    alert("Operação cancelada.");
    break; 
  }

  const salarioInicial = parseFloat(salarioInicialInput);

  if (!isNaN(salarioInicial) && salarioInicial > 0) {
    calcularSalario(salarioInicial);
    break; 
  } else {
    alert("Valor inválido! Por favor, digite um número positivo.");
  }
}

function calcularSalario(salario) {
  let percentualAumento = 0.0015; // 0.15%
  const anoAtual = new Date().getFullYear();

  console.log(`Salário inicial em 1995: R$ ${salario.toFixed(2)}`);

  for (let ano = 1996; ano <= anoAtual; ano++) {
    const aumento = salario * percentualAumento;
    salario += aumento;
    console.log(`Ano: ${ano} | Percentual: ${(percentualAumento * 100).toFixed(4)}% | Salário Atualizado: R$ ${salario.toFixed(2)}`);
    percentualAumento *= 2;
  }

  const salarioFormatado = salario.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  
  console.log("-----------------------------------------");
  alert(`O salário atual do funcionário em ${anoAtual} é de: ${salarioFormatado}`);
  console.log(`RESULTADO FINAL: O salário em ${anoAtual} é de ${salarioFormatado}`);
}