// 1. Configurações iniciais do jogo ao carregar a página
const numeroSecreto = Math.floor(Math.random() * 100) + 1; // Gera entre 1 e 100
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;

// Captura os elementos do HTML
const botaoChutar = document.getElementById("btnChutar");
const inputPalpite = document.getElementById("palpite");
const pMensagem = document.getElementById("mensagemJogo");
const pTentativas = document.getElementById("tentativasRestantes");

// 2. Adiciona o escutador de eventos no botão
botaoChutar.addEventListener("click", function() {
    // Converte o palpite para número inteiro
    const palpite = parseInt(inputPalpite.value);

    // Validação 1: Verifica se deixou vazio ou digitou letras
    if (isNaN(palpite)) {
        pMensagem.textContent = "Por favor, digite um número válido.";
        return;
    }

    // Validação 2: Verifica se o número está fora do intervalo do jogo
    if (palpite < 1 || palpite > 100) {
        pMensagem.textContent = "O número deve estar entre 1 e 100.";
        return;
    }

    // Se passou pelas validações, diminui uma tentativa
    tentativasRestantes--;
    pTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Lógica de comparação do palpite
    if (palpite === numeroSecreto) {
        pMensagem.textContent = "🎉 Você acertou! Parabéns!";
        pMensagem.style.color = "green";
        encerrarJogo();
    } else if (palpite < numeroSecreto) {
        pMensagem.textContent = "📉 O número secreto é maior!";
        pMensagem.style.color = "orange";
    } else {
        pMensagem.textContent = "📈 O número secreto é menor!";
        pMensagem.style.color = "orange";
    }

    // Verifica se as tentativas acabaram e o jogador perdeu
    if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
        pMensagem.textContent = `❌ Você perdeu! O número secreto era ${numeroSecreto}.`;
        pMensagem.style.color = "red";
        encerrarJogo();
    }

    // Limpa o campo de texto automaticamente para o próximo chute
    inputPalpite.value = "";
    inputPalpite.focus();
});

// Função auxiliar para travar os campos quando o jogo terminar
function encerrarJogo() {
    inputPalpite.disabled = true;
    botaoChutar.disabled = true;
}
