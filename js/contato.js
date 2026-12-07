
// Seleciona os elementos do formulário e os campos que serão utilizados.
const formulario = document.querySelector(".form-contato");
const botaoLimpar = document.querySelector(".btn-limpar");
const cartao = document.querySelector(".contato-card");
const faq = document.querySelector(".faq-contato");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const telefone = document.querySelector("#telefone");
const assunto = document.querySelector("#assunto");
const mensagem = document.querySelector("#mensagem");

// Evento do botão que limpa os campos do formulário.
botaoLimpar.addEventListener("click", function (event) {
    event.preventDefault();
    const confirmar = window.confirm(
        "Tem certeza que deseja limpar todos os campos?"
    );
    if (confirmar) {
        formulario.reset();
        limparErros();
        const sucesso = document.querySelector(".mensagem-sucesso");
        if (sucesso) {
            sucesso.remove();
        }
        cartao.classList.remove("animar-sucesso");
    }
});

// Controla a abertura e o fechamento da seção de perguntas frequentes.
if (faq) {
    faq.addEventListener("toggle", function () {
        faq.classList.toggle("faq-aberta", faq.open);
    });

    // Fecha a FAQ quando clicar fora dela
    document.addEventListener("click", function (event) {
        if (faq.open && !faq.contains(event.target)) {
            faq.open = false;
            faq.classList.remove("faq-aberta");
        }
    });
}

// Valida os campos antes de concluir
formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    removerSucesso();
    limparErros();
    let valido = true;

    // Verifica se o nome possui pelo menos 3 caracteres.
    if (nome.value.trim().length < 3) {
        mostrarErro(nome, "Digite seu nome completo.");
        valido = false;
    }

    // Verifica se o e-mail está preenchido e possui formato válido.
    if (!email.value.trim().includes("@") || !email.validity.valid) {
        mostrarErro(email, "Digite um e-mail válido.");
        valido = false;
    }

    // Remove caracteres que não são números para validar o telefone.
    const numerosTelefone = telefone.value.replace(/\D/g, "");
    if (numerosTelefone.length < 10 || numerosTelefone.length > 11 || !telefone.validity.valid) {
        mostrarErro(telefone, "Digite um telefone válido.");
        valido = false;
    }

    // Verifica se o usuário escolheu um assunto.
    if (assunto.value === "") {
        mostrarErro(assunto, "Escolha um assunto.");
        valido = false;
    }

    // Verifica se a mensagem possui pelo menos 10 caracteres.
    if (mensagem.value.trim().length < 10) {
        mostrarErro(mensagem, "Digite pelo menos 10 caracteres.");
        valido = false;
    }

    // Se todos os campos estiverem corretos, mostra a confirmação.
    if (valido) {
        mostrarSucesso();
    }
});

// Mostra os erros junto aos campos
function mostrarErro(campo, texto) {
    campo.classList.add("campo-invalido");
    const erro = document.createElement("small");
    erro.classList.add("erro-campo");
    erro.textContent = texto;
    campo.parentElement.appendChild(erro);
}

// Remove todas as mensagens de erro e as classes de campo inválido.
function limparErros() {
    document.querySelectorAll(".erro-campo").forEach(function (erro) {
        erro.remove();
    });
    document.querySelectorAll(".campo-invalido").forEach(function (campo) {
        campo.classList.remove("campo-invalido");
    });
}

// Exibe a confirmação da validação
function mostrarSucesso() {
    let aviso = document.querySelector(".mensagem-sucesso");
    if (!aviso) {
        aviso = document.createElement("div");
        aviso.classList.add("mensagem-sucesso");
        formulario.appendChild(aviso);
    }
    aviso.textContent = "Validação concluída! Seus dados estão corretos.";

    // Reinicia a animação para que ela possa acontecer novamente.
    cartao.classList.remove("animar-sucesso");
    void cartao.offsetWidth;
    cartao.classList.add("animar-sucesso");
}

// Adiciona eventos aos campos para remover erros enquanto o usuário corrige as informações.
document.querySelectorAll(
    ".campo-contato input, .campo-contato select, .campo-contato textarea, .campo-mensagem-contato textarea"
).forEach(function (campo) {
    campo.addEventListener("input", removerErroCampo);
    campo.addEventListener("change", removerErroCampo);
});

// Remove o erro do campo assim que ele é alterado.
function removerErroCampo(event) {
    removerSucesso();
    const campo = event.target;
    campo.classList.remove("campo-invalido");
    const grupo = campo.closest(
        ".campo-contato, .campo-mensagem-contato"
    );
    if (grupo) {
        const erro = grupo.querySelector(".erro-campo");
        if (erro) {
            erro.remove();
        }
    }
}

// Remove a mensagem de sucesso e a animação do cartão.
function removerSucesso() {
    const sucesso = document.querySelector(".mensagem-sucesso");
    if (sucesso) {
        sucesso.remove();
    }
    cartao.classList.remove("animar-sucesso");
}
