function iniciarJogo() {
    // 1. Número secreto definido diretamente no código (você pode alterar esse valor)
    const numeroSecreto = 42;
    const maxTentativas = 5;
    let acertou = false;

    const caixaResultado = document.getElementById("resultado");

    // 2. Laço de repetição FOR para controlar as 5 tentativas
    for (let tentativa = 1; tentativa <= maxTentativas; tentativa++) {
        // Pede o palpite ao jogador
        let entrada = prompt(`Tentativa ${tentativa} de ${maxTentativas}:\nDigite seu palpite para o número secreto:`);

        // Caso o usuário clique em "Cancelar" na janela
        if (entrada === null) {
            caixaResultado.innerHTML = "Jogo cancelado pelo jogador.";
            return;
        }

        // Converte o texto digitado para número inteiro
        let palpite = Number(entrada);

        // Valida se o jogador digitou um número válido
        if (isNaN(palpite) || entrada.trim() === "") {
            alert("Por favor, digite apenas números válidos!");
            tentativa--; // Não desconta a tentativa se digitar texto inválido
            continue;
        }

        // 3. Estruturas condicionais verificando se acertou, ou se é maior (>) ou menor (<)
        if (palpite === numeroSecreto) {
            alert("Parabéns! Você acertou o número secreto!");
            caixaResultado.innerHTML = `🎉 <strong>Parabéns!</strong> Você acertou o número secreto (<strong>${numeroSecreto}</strong>) na ${tentativa}ª tentativa!`;
            acertou = true;
            break; // Interrompe o laço FOR imediatamente ao acertar
        } else if (palpite > numeroSecreto) {
            alert(`O número ${palpite} é MAIOR que o número secreto! Tente novamente.`);
        } else if (palpite < numeroSecreto) {
            alert(`O número ${palpite} é MENOR que o número secreto! Tente novamente.`);
        }
    }

    // 4. Verifica se o jogador esgotou todas as tentativas sem acertar
    if (!acertou) {
        alert(`Você perdeu! Suas 5 tentativas acabaram. O número secreto era ${numeroSecreto}.`);
        caixaResultado.innerHTML = `❌ <strong>Você perdeu!</strong> Suas 5 tentativas acabaram.<br>O número correto era: <strong>${numeroSecreto}</strong>.`;
    }
}
