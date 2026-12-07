
// Limita a quantidade de cremes e sorvetes selecionados.
const escolhas = document.querySelectorAll('.creme, .sorvetes');

escolhas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        // Conta quantas opções entre cremes e sorvetes foram marcadas.
        const marcados = document.querySelectorAll('.creme:checked, .sorvetes:checked');

        if (marcados.length > 4) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 4 opções entre cremes e sorvetes.');
        }
    })
});

// Limita a quantidade de acompanhamentos.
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

// Limita a quantidade de coberturas.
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

// Função responsável por adicionar o açaí ao carrinho.
function adicionarCarrinho() {
    // Informações do açaí
    const nome = "Açaí Especial";
    const preco = 15.00;
    const imagem = "img/acai2.png";

    // Busca todas as checkbox marcadas na área principal.
    const selecionados = document.querySelectorAll(
        ".dec input[type='checkbox']:checked"
    );

    // Armazena os acompanhamentos escolhidos pelo cliente.
    const adicionais = [];

    selecionados.forEach(item => {
        // Pega o texto do label do checkbox.
        const label = item.closest("label");

        if (label) {
            adicionais.push(label.textContent.trim());
        }
    });

    // Recupera os produtos já salvos no localStorage.
    let carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];

    // Cria um objeto com as informações do produto.
    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem,
        quantidade: 1,
        adicionais: adicionais
    };

    // Adiciona o novo produto à lista do carrinho.
    carrinho.push(produto);

    // Salva a lista atualizada no localStorage.
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    // Desmarca todas as opções selecionadas.
    selecionados.forEach(item => {
        item.checked = false;
    });

    alert("Açaí adicionado ao carrinho!");

    // Redireciona o cliente para a página do carrinho.
    window.location.href = "carrinho.html";
}

// Seleciona o botão de adicionar ao carrinho e conecta o evento de clique.
const botaoPedido = document.querySelector("#enviarpedido");
botaoPedido.addEventListener("click", adicionarCarrinho);
