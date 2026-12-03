// DECLARAÇÃO DE CONSTANTES
const pedra = document.getElementById("0");
const papel = document.getElementById("1");
const tesoura = document.getElementById("2");
const resultadoUser = document.getElementById("resultadoUser");
const resultadoPC = document.getElementById("resultadoPC");
const venceu = document.getElementById("venceu");
const perdeu = document.getElementById("perdeu");
const empatou = document.getElementById("empatou");
const botaoRecomecar = document.getElementById("botaoRecomecar");
const inputNome = document.getElementById("nomeJogador");
// DECLARAÇÃO DE VARIÁVEIS
let jogoUser = "pedra";
let jogoPC;

// RANDOM PARA ESCOLHA DO COMPUTADOR
let escolhaPC = Math.floor(Math.random() * 3);

// FUNÇÃO PARA ESCOLHA DO JOGADOR
function escolha(elemento) {
    elemento.classList.add("selecionado");

    document.querySelectorAll(".containerImagem:not(.selecionado)").forEach((e) => e.classList.add("oculto"));
    /*
        // SELEÇÃO DE ELEMENTOS
            1. document.querySelectorAll(): Seleciona múltiplos elementos no documento.
            2. .containerImagem: Seleciona elementos com a classe containerImagem.
            3. :not(.selecionado): Exclui elementos que possuem a classe selecionado.

        // ADICIONANDO CLASSE
            1. forEach(): Aplica uma função a cada elemento selecionado.
            2. (e) => { ... }: Função anônima que recebe cada elemento como parâmetro e.
            3. e.classList.add("oculto"): Adiciona a classe oculto ao elemento.
    */

    document.getElementById("resultadoJogo").style.display = "flex";

    switch (elemento) {
        case pedra:
            resultadoUser.src = "img/pedra.png";
            jogoUser = "pedra";
            break;
        case papel:
            resultadoUser.src = "img/papel.png";
            jogoUser = "papel";
            break;
        case tesoura:
            resultadoUser.src = "img/tesoura.png";
            jogoUser = "tesoura";
            break;
        default:
            alert("Erro no código");
    }
}

// FUNÇÃO DE VERIFICAÇÃO DE RESULTADO
function verificarResultado() {
    // Pega o nome digitado. Se estiver vazio, usa "Jogador" como padrão
    const nome = inputNome.value.trim() || "Jogador";

    // Frases usando ${nome} para personalizar
    const textoVenceu = [
        `${nome} me venceu!`,
        `Eu não acredito que perdi... Sou uma I,A, muito fraca. Você ganha de mim, ${nome}!`,
        `Quero uma revanche, ${nome}! Você vai ganhar só essa vez!`,
        `${nome}!!! Só ganha de I,A, quero ver ganhar de outra pessoa real!`,
        `Parabéns ${nome}, você teve sorte dessa vez!` // 5ª frase adicionada para evitar erro
    ];

    const textoPerdeu = [
        `Eu ganhei de você, ${nome}! Pito pito pito, cara de Mosquito`,
        `Eu sou muito competente! Eu ganho fácil de você, ${nome}`,
        `Vou vencer todas, quac quac, patinho na lagoa`,
        `${nome}, chama alguém pra te ajudar porque você não consegue ganhar de mim hahaha`,
        `Aiaiai, eu ganhei mais uma vez de você, ${nome}`
    ];

    const textoEmpate = [
        `Empatamos, ${nome}. Vamos jogar de novo? Quem perder paga um mico!`,
        `Não venci! Mas você também não ganhou, ${nome}.`,
        `É até legal o empate, pelo menos você não pode tirar sarro de mim`,
        `Não quero empatar nem perder, quero ganhar de você, ${nome}. Vamos jogar de novo`,
        `${nome} não ganha de mim, no máximo empata. Quer tentar de novo?`
    ];

    let textoFinal = "";
    // Sorteia baseado no tamanho exato da lista (evita erros)
    let frase = Math.floor(Math.random() * 5);

    // Executar a condição para definir o resultado e a frase a ser dita
    switch (jogoUser + jogoPC) {
        case "pedratesoura":
        case "papelpedra":
        case "tesourapapel":
            venceu.style.display = "block";
            textoFinal = textoVenceu[frase];
            break;
        case "pedrapapel":
        case "papeltesoura":
        case "tesourapedra":
            perdeu.style.display = "block";
            textoFinal = textoPerdeu[frase];
            break;
        case "pedrapedra":
        case "papelpapel":
        case "tesouratesoura":
            empatou.style.display = "block";
            textoFinal = textoEmpate[frase];
            break;
        default:
            if (frase < 0 || frase > 5) {
                textoFinal = "Não vou comentar essa!";
            };
    }

    // Chamada da fala
    const voz = speechSynthesis.getVoices()[0];
    const fala = new SpeechSynthesisUtterance(textoFinal);
    fala.voice = voz;
    speechSynthesis.speak(fala);

    // Mostrar o botão de Novo Jogo
    botaoRecomecar.style.display = "inline-block";
}

//FUNÇÃO RECOMECAR O JOGO
function recomecar() {
    // Remover classe selecionada
    document.querySelector(".selecionado").classList.remove("selecionado");

    // Remover classe oculto
    document.querySelectorAll(".oculto").forEach((e) => e.classList.remove("oculto"));

    // Remover resultado
    document.getElementById("resultadoJogo").style.display = "none";

    // Remover mensagem do resultado
    venceu.style.display = "none";
    perdeu.style.display = "none";
    empatou.style.display = "none";

    // Reiniciar variáveis
    jogoUser = "pedra";
    jogoPC = undefined;

    // Gerar nova escolha do computador
    escolhaPC = Math.floor(Math.random() * 3);
    botaoRecomecar.style.display = "none";
}

// FUNÇÃO PARA ROLAR IMGS ANTES DO RESULTADO DO USUARIO
function animarTrocaImagemUser(elemento, imagem) {
    let imagens = ["pedra", "papel", "tesoura", "pedra", "papel", "tesoura", "pedra", "papel", "tesoura"];
    let i = 0;
    let tempo = setInterval(() => {
        elemento.src = `img/${imagens[i]}.png`;
        i = (i + 1) % imagens.length;
        if (i === 0) {
            clearInterval(tempo);
            elemento.src = `img/${imagem}.png`;
        }
    }, 100); // Tempo de troca de imagem (100ms)
}

// FUNÇÃO PARA ROLAR IMGS ANTES DO RESULTADO DO COMPUTADOR
function animarTrocaImagemPC(elemento, imagem) {
    let imagens = ["tesoura", "pedra", "papel", "tesoura", "pedra", "papel", "tesoura", "pedra", "papel"];
    let i = 0;
    let tempo = setInterval(() => {
        elemento.src = `img/pc-${imagens[i]}.png`;
        i = (i + 1) % imagens.length;
        if (i === 0) {
            clearInterval(tempo);
            elemento.src = `img/pc-${imagem}.png`;
        }
    }, 100); // Tempo de troca de imagem (100ms)
}

// Modifique os eventos de clique
pedra.addEventListener("click", () => {
    escolha(pedra);
    jogoPC = ["pedra", "papel", "tesoura"][escolhaPC];
    animarTrocaImagemUser(resultadoUser, jogoUser);
    animarTrocaImagemPC(resultadoPC, jogoPC);
    setTimeout(verificarResultado, 1300);

});

papel.addEventListener("click", () => {
    escolha(papel);
    jogoPC = ["pedra", "papel", "tesoura"][escolhaPC];
    animarTrocaImagemUser(resultadoUser, jogoUser);
    animarTrocaImagemPC(resultadoPC, jogoPC);
    setTimeout(verificarResultado, 1300);
});

tesoura.addEventListener("click", () => {
    escolha(tesoura);
    jogoPC = ["pedra", "papel", "tesoura"][escolhaPC];
    animarTrocaImagemUser(resultadoUser, jogoUser);
    animarTrocaImagemPC(resultadoPC, jogoPC);
    setTimeout(verificarResultado, 1300);
});
