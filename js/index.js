console.log("Página inicial carregada");

// Menu de navegação responsivo

const botao = document.getElementById("botao_hamburguer");
const menu = document.getElementById("menu");

// Abre e fecha o menu
botao.addEventListener("click", function () {
    menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", menu.classList.contains("aberto"));

    if (menu.classList.contains("aberto")) {
        botao.textContent = "Fechar";
    } else {
        botao.textContent = "☰ Menu";
    }
});

// Fecha em telas maiores
window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
        menu.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
        botao.textContent = "☰ Menu";
    }
});

// Fecha ao clicar fora
document.addEventListener("click", function (evento) {
    if (!menu.contains(evento.target) && !botao.contains(evento.target)) {
        menu.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
        botao.textContent = "☰ Menu";
    }
});