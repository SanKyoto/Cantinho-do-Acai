console.log("Página inicial carregada");

const botao = document.getElementById("botao_hamburguer");
const menu = document.getElementById("menu");

botao.addEventListener("click", function () {
    menu.classList.toggle("aberto");

    if (menu.classList.contains("aberto")) {
        botao.textContent = "Fechar";
    } else {
        botao.textContent = "☰ Menu";
    }
});

window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
        menu.classList.remove("aberto");
        botao.textContent = "☰ Menu";
    }
});

document.addEventListener("click", function (evento) {
    if (!menu.contains(evento.target) && !botao.contains(evento.target)) {
        menu.classList.remove("aberto");
        botao.textContent = "☰ Menu";
    }
});