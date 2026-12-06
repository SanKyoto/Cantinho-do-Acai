const imagens = document.querySelectorAll(".galeria img, .imagem_principal img");
const modal = document.getElementById("modalImagem");
const imagemAmpliada = document.getElementById("imagemAmpliada");
const fecharModal = document.getElementById("fecharModal");
// Abre a imagem ampliada
imagens.forEach(function (imagem) {
    imagem.addEventListener("click", function () {
        imagemAmpliada.src = imagem.src;
        imagemAmpliada.alt = imagem.alt;
        modal.classList.add("ativo");
    });
});
// Fecha o modal
fecharModal.addEventListener("click", function () {
    modal.classList.remove("ativo");
});
modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
        modal.classList.remove("ativo");
    }
});
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        modal.classList.remove("ativo");
    }
});