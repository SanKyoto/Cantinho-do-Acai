const formulario = document.querySelector(".form-contato");
const botaoLimpar = document.querySelector(".btn-limpar");
const cartao = document.querySelector(".contato-card");
const faq = document.querySelector(".faq-contato");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const senha = document.querySelector("#senha");
const confirmarSenha = document.querySelector("#confirmar");
const telefone = document.querySelector("#telefone");
const assunto = document.querySelector("#assunto");
const mensagem = document.querySelector("#mensagem");
botaoLimpar.addEventListener ("click", function (event) {
    event.preventDefault();
    const confirmar = window.confirm(
        "Tem certeza que deseja limpar todos os campos?"
    );
    if (confirmar) {
        formulario.reset();
        limparErros();
        const sucesso = document.querySelector (".mensagem-sucesso");
        if (sucesso) {
            sucesso.remove();
        }
cartao.classList.remove ("animar-sucesso");
    }
});
document.addEventListener("click", function(event) {
    if(faq&&faq.open&&!faq.contains(event.target)) {
        faq.open = false;
    }
})