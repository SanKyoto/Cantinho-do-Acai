console.log("Pagina inicial carregada")

const botaoMenu = document.getElementById("botao_hamburguer");
const menu = document.getElementById("menu");
botaoMenu.addEventListener("click", function() {
    menu.classList.toggle("aberto");
});