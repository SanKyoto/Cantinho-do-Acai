console.log("Pagina inicial carregada")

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
