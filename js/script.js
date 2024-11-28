let pedra = document.getElementById("0");
let papel = document.getElementById("1");
let tesoura = document.getElementById("2");
let resultadoUser = document.getElementById("resultadoUser");
let resultadoPC = document.getElementById("resultadoPC");
let jogoUser = jogoPC = "pedra";
let venceu = document.getElementById("venceu");
let perdeu = document.getElementById("perdeu");
let empatou = document.getElementById("empatou");
const escolhaPC = Math.floor(Math.random() * 3);

function escolha(elemento) {

    // Adiciona classe selecionado ao elemento escolhido
    elemento.classList.add('selecionado');

    // Oculta os outros elementos
    var outrosElementos = document.querySelectorAll('.containerImagem:not(.selecionado)');
    outrosElementos.forEach(
        function (elemento) {
            elemento.classList.add('oculto');
        }
    );

    document.getElementById("resultadoJogo").style.display = "flex";

    if (elemento === pedra) {
        resultadoUser.src = "img/pedra.png";
    } else if (elemento === papel) {
        resultadoUser.src = "img/papel.png";
        jogoUser = "papel";
    } else {
        resultadoUser.src = "img/tesoura.png";
        jogoUser = "tesoura";
    }

}

if (escolhaPC == 0) {
    resultadoPC.src = "img/pc-pedra.png";
} else if (escolhaPC == 1) {
    resultadoPC.src = "img/pc-papel.png";
    jogoPC = "papel";
} else {
    resultadoPC.src = "img/pc-tesoura.png";
    jogoPC = "tesoura";
}

function verificarResultado() {
    switch (jogoUser + jogoPC) {
        case "pedrapedra":
            empatou.style.display = "block";
            break;
        case "pedrapapel":
            perdeu.style.display = "block";
            break;
        case "pedratesoura":
            venceu.style.display = "block";
            break;
        case "papelpapel":
            empatou.style.display = "block";
            break;
        case "papeltesoura":
            perdeu.style.display = "block";
            break;
        case "papelpedra":
            venceu.style.display = "block";
            break;
        case "tesouratesoura":
            empatou.style.display = "block";
            break;
        case "tesourapedra":
            perdeu.style.display = "block";
            break;
        case "tesourapapel":
            venceu.style.display = "block";
            break;
        default:
            alert("erro");
    }

}

pedra.addEventListener("click", () => {
    escolha(pedra);
    verificarResultado();
});

papel.addEventListener("click", () => {
    escolha(papel);
    verificarResultado();
});
tesoura.addEventListener("click", () => {
    escolha(tesoura);
    verificarResultado();
});

