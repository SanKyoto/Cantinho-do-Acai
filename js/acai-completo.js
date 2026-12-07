// Limita os cremes e sorvetes
const escolhas = document.querySelectorAll('.creme, .sorvetes');
escolhas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.creme:checked, .sorvetes:checked');
        if (marcados.length > 6) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 6 opções entre cremes e sorvetes.');
        }
    })
});
const coberturas = document.querySelectorAll('.coberturas');
coberturas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.coberturas:checked');
        if (marcados.length > 3) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 3 coberturas.');
        }
    })
});
function adicionarCarrinho() {
    const nome = "Açaí Completo";
    const preco = 17.00;
    const imagem = "img/açaí3.png";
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
    let carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];
    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem,
        quantidade: 1,
        adicionais: adicionais
    };
    carrinho.push(produto);
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );
    selecionados.forEach(item => {
        item.checked = false;
    });
    alert("Açaí adicionado ao carrinho!");
    window.location.href = "carrinho.html";
}
const botaoPedido = document.querySelector("#enviarpedido");
botaoPedido.addEventListener("click", adicionarCarrinho);