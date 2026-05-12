
//ADIVINHAÇÃO DE NÚMERO
//function verificarPalpite(palpite) {
//    const numeroAleatorio = Math.floor(Math.random() * 10) + 1
    
//    if (isNaN(palpite)) {
//        return "Digite um número válido!"
//    }

//    if (palpite === numeroAleatorio) {
//        return "Acertou! O número era " + numeroAleatorio
//    }

//    return "Errou! O número era " + numeroAleatorio + " e você chutou " + palpite
//}

//const tentativa = Number(prompt("Chute um número de 1 a 10:"))
//alert(verificarPalpite(tentativa))





//ARROW FUNCTION SEM PARÂMETROS
//const gerarNumeroAleatorio = () => Math.floor(Math.random() * 100)

//console.log(gerarNumeroAleatorio()) // número aleatório entre 0 e 99





//ARROW FUNCTION COM PARÂMETROS

//// Com parênteses (sempre funciona)
//const dobro = (n) => n * 2

// Sem parênteses (só com um parâmetro)
//const dobro = n => n * 2

//console.log(dobro(5))  // 10
//console.log(dobro(15)) // 30



//ARROW FUNCTION
// Função tradicional
//function soma(a, b) {
//  return a + b
//}

// Mesma função como arrow function
//const soma = (a, b) => {
//    return a + b
//}

// Versão curta (uma linha com return implícito)
//const soma = (a, b) => a + b





//COMUNICAÇÃO ENTRE FUNÇÕES

// Coleta
//const coletarNome = () => {
//    return prompt("Qual seu nome?")
//}

//const coletarIdade = () => {
//    return Number(prompt("Qual sua idade?"))
//}

// Lógica — monta a mensagem
//const montarMensagem = (nome, idade) => {
//    return "Olá, " + nome + "! Você tem " + idade + " anos."
//}

// Exibição — só exibe
//const exibirMensagem = (mensagem) => {
//    alert(mensagem)
//}

// Orquestradora
//const iniciar = () => {
//    const idade = coletarIdade()
//    const mensagem = montarMensagem(nome, idade)
//    exibirMensagem(mensagem)
//}

//iniciar()






//FUNCAO DOIS PARÂMETROS

//function soma(num1, num2) {
//    return num1 + num2
//}

//console.log(soma(5, 3))   // 8
//console.log(soma(10, 20)) // 30





//FUNCAO PARAMENTROS PRE DEFINIDOS
//function saudacao(nome, periodo = "dia") {
//    return "Bom " + periodo + ", " + nome + "!"
//}

//console.log(saudacao("Ana"))          // "Bom dia, Ana!"
//console.log(saudacao("Ana", "noite")) // "Bom noite, Ana!"







//FUNCTION TROCA LETRA A POR O
//function substituirLetra(texto) {
//    const textoMinusculo = texto.toLowerCase()

//    if (textoMinusculo.includes("a")) {
//        const textoSubstituido = textoMinusculo.replaceAll("a", "o")
//        return textoSubstituido
//    }

//    return texto
//}

//console.log(substituirLetra("Banana"))    // "bonono"
//console.log(substituirLetra("ABACATE"))   // "obocote"
//console.log(substituirLetra("Pedro"))     // "Pedro"

//const substituirLetra = (texto) => {
//    const textoMinusculo = texto.toLowerCase()

//    if (textoMinusculo.includes("a")) {
//        return textoMinusculo.replaceAll("a", "o")
//    }

//    return texto
//}

//console.log(substituirLetra("Banana"))    // "bonono"
//console.log(substituirLetra("ABACATE"))   // "obocote"
//console.log(substituirLetra("Pedro"))     // "Pedro"






//FUNCAO LIMPAR E FORMARAR
//function limparEFormatar(texto) {
//    const textoLimpo = texto.trim()
//    const textoMaiusculo = textoLimpo.toUpperCase()
//    return textoMaiusculo
//}

//console.log(limparEFormatar("  olá mundo  ")) // "OLÁ MUNDO"
//console.log(limparEFormatar(" fiap "))         // "FIAP"


//const limparEFormatar = (texto) => {
//    return texto.trim().toUpperCase()
//}

//console.log(limparEFormatar("  olá mundo  ")) // "OLÁ MUNDO"
//console.log(limparEFormatar(" fiap "))         // "FIAP"





//FUNCTION SAUDACOES

//function saudacao(nome) {
//    return "Olá, " + nome + "!"
//}

//const mensagem = saudacao("Maria")
//console.log(mensagem) // "Olá, Maria!"

// Chamando direto no console.log
//console.log(saudacao("Carlos")) // "Olá, Carlos!"