// Limita os cremes e sorvetes
const escolhas = document.querySelectorAll('.creme, .sorvetes');
escolhas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.creme:checked, .sorvetes:checked');
        if (marcados.length > 2) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 2 opções entre cremes e sorvetes.');
        }
    })
});
const acompanhamentos = document.querySelectorAll('.acompanhamentos');
acompanhamentos.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.acompanhamentos:checked');
        if (marcados.length > 5) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 5 acompanhamentos.');
        }
    })
});
const coberturas = document.querySelectorAll('.coberturas');
coberturas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.coberturas:checked');
        if (marcados.length > 1) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 1 cobertura.');
        }
    })
});





function adicionarCarrinho() {
    const nome = "Açaí Tradicional";
    const preco = 12.00;
    const imagem = "img/acai1.png";

    const selecionados = document.querySelectorAll(
        ".dec input[type='checkbox']:checked"
    );

    const adicionais = [];

    selecionados.forEach(item => {
        const label = item.closest("label");

        if (label) {
            adicionais.push(label.textContent.trim());
        }
    });

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem,
        quantidade: 1,
        adicionais: adicionais
    };

    carrinho.push(produto);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Açaí adicionado ao carrinho!");

    window.location.href = "carrinho.html";
}
const botaoPedido = document.querySelector("#enviarpedido");
botaoPedido.addEventListener("click", adicionarCarrinho);