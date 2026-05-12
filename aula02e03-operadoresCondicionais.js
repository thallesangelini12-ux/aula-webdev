// === ENTRADA ===
// EXERCICIO CALCULADORA DE IMC (Índice de Massa Corporal)
//let peso = Number(prompt("Digite seu peso em kg:"));
//let altura = Number(prompt("Digite sua altura em metros:"));

// === PROCESSAMENTO ===
//let imc = peso / (altura * altura);

// === SAÍDA ===
//alert(`Seu IMC é: ${imc.toFixed(2)}`);

//Obs: o toFixed(2) é usado para limitar o número de casas decimais a 2, 
//tornando a saída mais legível.


// === ENTRADA ===
// EXERCICIO CALCULADORA SIMPLES
//let n1 = prompt("Digite o primeiro número");
//let n2 = prompt("Digite o segundo número");
//let op = prompt("Operação: +, -, * ou /");

// === VALIDAÇÃO DE CANCELAMENTO ===
//if (n1 === null || n2 === null || op === null) {
//  alert("Operação cancelada pelo usuário.");
//}
// === VALIDAÇÃO DE CAMPOS VAZIOS ===
//else if (n1 === "" || n2 === "" || op === "") {
//  alert("Preencha todos os campos!");
//}
// === VALIDAÇÃO DE TIPO ===
//else if (isNaN(n1) || isNaN(n2)) {
//  alert("Digite apenas números!");
//}
// === VALIDAÇÃO DA OPERAÇÃO ===
//else if (op !== "+" && op !== "-" && op !== "*" && op !== "/") {
//  alert("Operação inválida! Use +, -, * ou /");
//}
// === PROCESSAMENTO E SAÍDA ===
//else {
//  n1 = Number(n1);
//  n2 = Number(n2);
//  let resultado;

//  if (op === "+") {
//    resultado = n1 + n2;
//  } else if (op === "-") {
//    resultado = n1 - n2;
//  } else if (op === "*") {
//    resultado = n1 * n2;
//  } else if (op === "/") {
//    if (n2 === 0) {
//      alert("Não é possível dividir por zero!");
//    } else {
//      resultado = n1 / n2;
//    }
//  }

//  if (resultado !== undefined) {
//    alert("Resultado: " + resultado);
//  }
//}


// === ENTRADA ===
// EXERCICIO CONVERSOR DE METROS PARA CENTÍMETROS
//let metros = Number(prompt("Digite a distância em metros:"));

// === PROCESSAMENTO ===
//let centimetros = metros * 100;

// === SAÍDA ===
//alert(`${metros}m equivale a ${centimetros}cm`);


// === ENTRADA ===
// EXERCICIO CALCULADORA DE PREÇO POR PESO
//let peso = Number(prompt("Digite o peso do produto em gramas:"));

// === PROCESSAMENTO ===
//let preco = (peso / 100) * 5;

// === SAÍDA ===
//alert(`O preço do produto é: R$${preco.toFixed(2)}`);



/// === ENTRADA ===
// EXERCICIO CALCULADORA SIMPLES COM OPERAÇÕES CONDICIONAIS
/* 
    1. Código somar com erro de tipagem
*/

// let numero1 = prompt("Digite o primeiro número")
// let numero2 = prompt("Digite o segundo número")

// let resultado = numero1 + numero2

// alert(`O resultado da soma é: ${resultado}`)

/*
    2. Código corrigido para somar corretamente
*/
//let numero1 = parseFloat(prompt("Digite o primeiro número"))
//let numero2 = parseFloat(prompt("Digite o segundo número"))
//let operacao = prompt("Digite a operação desejada (+, -, *, /):")

//if(operacao === "+") {
//    let resultado = numero1 + numero2
//    alert(`O resultado da soma é: ${resultado}`)
//}
//else if(operacao === "-") {
//    let resultado = numero1 - numero2
//    alert(`O resultado da subtração é: ${resultado}`)
//}
//else if(operacao === "*") {
//    let resultado = numero1 * numero2
//    alert(`O resultado da multiplicação é: ${resultado}`)
//}
//else if(operacao === "/") {
//    if(numero2 !== 0) {
//        let resultado = numero1 / numero2
//        alert(`O resultado da divisão é: ${resultado}`)
//    } else {
//        alert("Erro: Divisão por zero não é permitida.")
//    }
//}
//else{
//alert("Operação inválida. Por favor, escolha entre +, -, *, /.")
//}