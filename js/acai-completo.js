
// Limita a quantidade de cremes e sorvetes.
const escolhas = document.querySelectorAll('.creme, .sorvetes');

escolhas.forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        // Conta quantas opções foram selecionadas.
        const marcados = document.querySelectorAll('.creme:checked, .sorvetes:checked');

        if (marcados.length > 6) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 6 opções entre cremes e sorvetes.');
        }
    })
});

// Limita a quantidade de coberturas.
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

// Função responsável por adicionar o açaí ao carrinho.
function adicionarCarrinho() {
    // Informações do produto.
    const nome = "Açaí Completo";
    const preco = 17.00;
    const imagem = "img/açaí3.png";

    // Busca todas as opções marcadas pelo cliente.
    const selecionados = document.querySelectorAll(
        ".dec input[type='checkbox']:checked"
    );

    // Guarda os nomes dos adicionais escolhidos.
    const adicionais = [];

    selecionados.forEach(item => {
        // Pega o texto que está dentro do label.
        const label = item.closest("label");

        if (label) {
            adicionais.push(label.textContent.trim());
        }

    });

    // Recupera os produtos que já estão salvos no carrinho.
    let carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];

    // Cria o objeto com os dados do açaí.
    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem,
        quantidade: 1,
        adicionais: adicionais
    };

    // Adiciona o produto à lista do carrinho.
    carrinho.push(produto);

    // Salva a lista atualizada no localStorage.
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    // Desmarca as opções depois de adicionar o produto.
    selecionados.forEach(item => {
        item.checked = false;
    });

    alert("Açaí adicionado ao carrinho!");

    // Envia o cliente para a página do carrinho.
    window.location.href = "carrinho.html";
}

// Seleciona o botão e adiciona o evento de clique.
const botaoPedido = document.querySelector("#enviarpedido");
botaoPedido.addEventListener("click", adicionarCarrinho);
