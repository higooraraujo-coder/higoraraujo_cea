// Aguarda o DOM (estrutura da página) ser totalmente carregado
document.addEventListener("DOMContentLoaded", function() {

    // Elementos do efeito de digitação
    const typingElement = document.getElementById("typing-effect");
    const cursorElement = document.querySelector(".cursor");

    // Textos para o efeito, baseados no currículo
    const textArray = [
        "Analista Administrativo",
        "Administrador",
        "Analista Financeiro",
        "+10 Anos no Setor Financeiro",
        "Certificação ANBIMA de Especialista em Investimentos (CEA)"
    ];

    // Variáveis de controle
    let textArrayIndex = 0; // Índice do texto atual
    let charIndex = 0;      // Índice do caractere atual
    let isDeleting = false; // Flag para saber se está apagando

    const typeSpeed = 100; // Velocidade ao digitar
    const deleteSpeed = 50; // Velocidade ao apagar
    const delayBetweenTexts = 2000; // Tempo de espera com texto completo

    // Função principal do efeito
    function type() {
        const currentText = textArray[textArrayIndex];
        
        // Lógica para digitar ou apagar
        if (isDeleting) {
            // Apagando
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Digitando
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        // Adiciona classe 'typing' ao cursor para parar de piscar
        cursorElement.classList.add("typing");

        // Define a velocidade da próxima chamada
        let time = isDeleting ? deleteSpeed : typeSpeed;

        // Verifica se terminou de digitar a palavra
        if (!isDeleting && charIndex === currentText.length) {
            time = delayBetweenTexts; // Pausa antes de começar a apagar
            isDeleting = true;
        } 
        // Verifica se terminou de apagar a palavra
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textArrayIndex = (textArrayIndex + 1) % textArray.length; // Vai para a próxima palavra
            time = 500; // Pequena pausa antes de começar a digitar a nova palavra
        }

        // Continua o loop
        setTimeout(type, time);
    }

    // Inicia o efeito
    type();
});