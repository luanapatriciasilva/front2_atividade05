//exercício 6 - Retorno de investimento


function calcularInvestimento() {
  
    let capital = parseFloat(prompt("Digite o capital inicial (R$):"));
    let taxa = parseFloat(prompt("Digite a taxa de juros mensal (%):")) / 100; // Converte para decimal
    let tempo = parseInt(prompt("Digite o tempo em meses:"));
    
   
    let montante = capital * Math.pow(1 + taxa, tempo);
    
    // Exibe o resultado
    console.log(`Montante após ${tempo} meses: R$ ${montante.toFixed(2)}`);
}


calcularInvestimento();