//CONTAGEM REGRESSIVA VALIDACOES COM WHILE
// Coleta o número do usuário
//const numero = Number(prompt("Digite um número inteiro positivo:"))

// Valida se é um número
//if (isNaN(numero)) {
//    alert("Isso não é um número!")

// Valida se é positivo
//} else if (numero <= 0) {
//    alert("O número deve ser positivo!")

// Valida se é inteiro
//} else if (numero !== Math.floor(numero)) {
//    alert("O número deve ser inteiro!")

// Se passou em todas as validações, executa a contagem
//} else {
//    let i = numero
//    while (i >= 1) {
//        console.log(i)
//        i--
//    }
//    alert("Contagem finalizada!")
//}






// CONTAGEM REGRESSIVA

//function contagemRegressiva(numero) {
//    while (numero >= 1) {
//        console.log(numero)
//        numero--
//    }
//}

//const numero = Number(prompt("Digite um número:"))
//contagemRegressiva(numero)





// JOGO DE ADIVINHAÇÃO
//const numeroSecreto = Math.floor(Math.random() * 10) + 1
//let tentativas = 0
//let palpite

//do {
//    palpite = Number(prompt("Chute um número de 1 a 10:"))
//    tentativas++

//    if (isNaN(palpite) || palpite < 1 || palpite > 10) {
//        alert("Digite um número válido entre 1 e 10!")
//    } else if (palpite < numeroSecreto) {
//        alert("Muito baixo! Tente um número maior.")
//    } else if (palpite > numeroSecreto) {
//        alert("Muito alto! Tente um número menor.")
//    }

//} while (palpite !== numeroSecreto)

//alert(`Parabéns! Você acertou em ${tentativas} tentativas! O número era ${numeroSecreto}`)





// NUMEROS DIVISORES
//const numero = Number(prompt("Digite um número:"))

//if (isNaN(numero) || numero <= 0) {
//    alert("Digite um número válido maior que zero!")
//} else {
//    let divisores = ""

//    for (let i = 1; i <= numero; i++) {
//        if (numero % i === 0) {
//            divisores = divisores + `${i}\n`
//        }
//    }

//    alert(`Divisores de ${numero}:\n\n${divisores}`)
//}







//TABUADA

//const numero = Number(prompt("Digite um número para ver a tabuada:"))

//if (isNaN(numero)) {
//    alert("Digite um número válido!")
//} else {
//    let tabuada = `Tabuada do ${numero}\n\n`

//    for (let i = 1; i <= 10; i++) {
//        tabuada = tabuada + `${numero} x ${i} = ${numero * i}\n`
//    }

//    alert(tabuada)
//}





//VALIDACAO INPUTS COM DO WHILE


//let nome

//do {
//    nome = prompt("Digite seu nome:")

//    if (!nome || nome.length <= 3) {
//        alert("O nome deve ter mais de 3 caracteres!")
//    }
//} while (!nome || nome.length <= 3)


//let idade

//do {
//    idade = Number(prompt("Digite sua idade:"))

//    if (isNaN(idade) || idade < 0 || idade > 150) {
//        alert("A idade deve ser um número entre 0 e 150!")
//    }
//} while (isNaN(idade) || idade < 0 || idade > 150)


//let salario

//do {
//    salario = Number(prompt("Digite seu salário:"))

//    if (isNaN(salario) || salario <= 0) {
//        alert("O salário deve ser um número maior que zero!")
//    }
//} while (isNaN(salario) || salario <= 0)


//let genero

//do {
//    genero = prompt("Digite seu gênero (f ou m):").toLowerCase()

//    if (genero !== "f" && genero !== "m") {
//        alert("Digite apenas 'f' ou 'm'!")
//    }
//} while (genero !== "f" && genero !== "m")


//let estadoCivil

//do {
//    estadoCivil = prompt("Digite seu estado civil (s, c, v ou d):").toLowerCase()

//    if (estadoCivil !== "s" && estadoCivil !== "c" && estadoCivil !== "v" && estadoCivil !== "d") {
//        alert("Digite apenas 's', 'c', 'v' ou 'd'!")
//    }
//} while (estadoCivil !== "s" && estadoCivil !== "c" && estadoCivil !== "v" && estadoCivil !== "d")


//alert(
//    `Cadastro realizado!\n\n`
//    + `Nome: ${nome}\n`
//    + `Idade: ${idade}\n`
//    + `Salário: R$ ${salario.toFixed(2)}\n`
//    + `Gênero: ${genero === "f" ? "Feminino" : "Masculino"}\n`
//    + `Estado Civil: ${estadoCivil.toUpperCase()}`
//)