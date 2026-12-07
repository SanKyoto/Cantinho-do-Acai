// Limita os cremes e sorvetes
const escolhas = document.querySelectorAll('.creme, .sorvetes');
escolhas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.creme:checked, .sorvetes:checked');
        if (marcados.length > 4) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 4 opções entre cremes e sorvetes.');
        }
    })
});
const acompanhamentos = document.querySelectorAll('.acompanhamentos');
acompanhamentos.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.acompanhamentos:checked');
        if (marcados.length > 7) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 7 acompanhamentos.');
        }
    })
});
const coberturas = document.querySelectorAll('.coberturas');
coberturas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        const marcados = document.querySelectorAll('.coberturas:checked');
        if (marcados.length > 2) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 2 coberturas.');
        }
    })
});
function adicionarCarrinho() {
    // Informações do açaí
    const nome = "Açaí Especial";
    const preco = 15.00;
    const imagem = "img/acai2.png";
    // Busca todas as checkbox marcadas
    const selecionados = document.querySelectorAll(
        ".dec input[type='checkbox']:checked"
    );
    // Armazena os acompanhamentos escolhidos
    const adicionais = [];
    selecionados.forEach(item => {
        // Pega o texto do label do checkbox
        const label = item.closest("label");
        if (label) {
            adicionais.push(label.textContent.trim());
        }
    });
    // Recupera os produtos já salvos
    let carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];
    // Cria o novo produto
    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem,
        quantidade: 1,
        adicionais: adicionais
    };
    // Adiciona o produto ao carrinho
    carrinho.push(produto);
    // Salva no localstorage
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );
    // Limpa as checkbox selecionadas
    selecionados.forEach(item => {
        item.checked = false;
    });
    alert("Açaí adicionado ao carrinho!");
    window.location.href = "carrinho.html";
}
const botaoPedido = document.querySelector("#enviarpedido");
botaoPedido.addEventListener("click", adicionarCarrinho);