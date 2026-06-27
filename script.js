// Seleciona os elementos principais do menu responsivo
const botaoMenu = document.getElementById("botaoMenu");
const linksMenu = document.getElementById("linksMenu");

// Exibe ou esconde o menu em telas menores
botaoMenu.addEventListener("click", function () {
    linksMenu.classList.toggle("ativo");
});

// Validação do formulário de contato
const formContato = document.getElementById("formContato");
const mensagemRetorno = document.getElementById("mensagemRetorno");

formContato.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Expressão regular simples para validar o formato do e-mail
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome === "" || email === "" || mensagem === "") {
        mensagemRetorno.textContent = "Por favor, preencha todos os campos.";
        mensagemRetorno.style.color = "red";
        return;
    }

    if (!padraoEmail.test(email)) {
        mensagemRetorno.textContent = "Por favor, informe um e-mail válido.";
        mensagemRetorno.style.color = "red";
        return;
    }

    // Simulação de envio da mensagem
    mensagemRetorno.textContent = "Mensagem enviada com sucesso!";
    mensagemRetorno.style.color = "green";

    // Limpa os campos após o envio simulado
    formContato.reset();

    alert("Mensagem enviada com sucesso!");
});
