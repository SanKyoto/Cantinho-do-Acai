
// Recupera os produtos salvos no carrinho.
let produtos = JSON.parse(localStorage.getItem("carrinho")) || [];
const taxaEntrega = 2;

// Mostra os produtos adicionados ao carrinho.
function mostrarProdutos() {
    const lista = document.getElementById("lista-produtos");
    if (!lista) return;

    lista.innerHTML = "";

    // Verifica se o carrinho está vazio.
    if (produtos.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
        atualizarTotal();
        return;
    }

    // Percorre os produtos e cria um elemento para cada um.
    produtos.forEach((produto, index) => {
        const item = document.createElement("article");
        item.classList.add("produto-carrinho");

        item.innerHTML = `
                <img src="${produto.imagem}" alt="${produto.nome}">
                <div class="info">
                    <h3>${produto.nome}</h3>
                    <p>Preço: R$ ${Number(produto.preco).toFixed(2)}</p>
                    <p><strong>Acompanhamentos:</strong>
                    ${produto.adicionais && produto.adicionais.length > 0
                ? produto.adicionais.join(", ")
                : "Nenhum"}</p>
                    <div class="quantidade">
                        <button type="button" class="diminuir">-</button>
                        <span>${produto.quantidade}</span>
                        <button type="button" class="aumentar">+</button>
                    </div>
                    <button type="button" class="remover">
                        Remover
                    </button>
                </div>
            `;

        lista.appendChild(item);

        // Adiciona os eventos aos botões de quantidade e remoção.
        item.querySelector(".diminuir").addEventListener("click", () => alterarQuantidade(index, -1));
        item.querySelector(".aumentar").addEventListener("click", () => alterarQuantidade(index, 1));
        item.querySelector(".remover").addEventListener("click", () => removerProduto(index));
    });

    atualizarTotal();
}

// Aumenta ou diminui a quantidade de um produto.
function alterarQuantidade(index, valor) {
    if (produtos[index].quantidade === 1 && valor === -1) {
        removerProduto(index);
        return;
    }

    produtos[index].quantidade += valor;

    if (produtos[index].quantidade <= 0) {
        removerProduto(index);
        return;
    }

    salvarCarrinho();
    mostrarProdutos();
}

// Remove um produto após a confirmação do cliente.
function removerProduto(index) {
    if (!confirm("Deseja remover este produto?")) return;

    produtos.splice(index, 1);

    salvarCarrinho();
    mostrarProdutos();
}

// Calcula os valores da compra.
function atualizarTotal() {
    let subtotal = produtos.reduce((soma, produto) => {
        return soma + (Number(produto.preco) * Number(produto.quantidade));
    }, 0);

    // Calcula a entrega somente quando há produtos no carrinho.
    let entrega = produtos.length > 0 ? taxaEntrega : 0;
    let total = subtotal + entrega;

    document.getElementById("subtotal").innerText =
        "R$ " + subtotal.toFixed(2);

    document.getElementById("entrega").innerText =
        "R$ " + entrega.toFixed(2);

    document.getElementById("total").innerText =
        "R$ " + total.toFixed(2);
}

// Salva os produtos no armazenamento local do navegador.
function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(produtos));
}

// Monta o pedido e encaminha o cliente para o WhatsApp.
function finalizarCompra() {
    if (produtos.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const nome = prompt("Qual é o seu nome?");
    if (!nome || !nome.trim()) return;

    let mensagem = "NOVO PEDIDO\nCliente: " + nome.trim() + "\n\n";
    let total = taxaEntrega;

    // Adiciona cada produto e seus acompanhamentos à mensagem.
    for (let produto of produtos) {
        mensagem += produto.quantidade + "x " + produto.nome + "\n";
        mensagem += "Adicionais: " + (produto.adicionais || []).join(", ") + "\n\n";
        total += produto.preco * produto.quantidade;
    }

    mensagem += "Entrega: R$ " + taxaEntrega.toFixed(2) + "\nTotal: R$ " + total.toFixed(2);

    // Abre o WhatsApp com a mensagem do pedido preenchida.
    window.location.href = "https://wa.me/5584996542947?text=" + encodeURIComponent(mensagem);
}

// Executa a exibição dos produtos ao carregar o arquivo.
mostrarProdutos();

// Conecta o botão à função de finalizar a compra.
document.getElementById("finalizarCompra").addEventListener("click", finalizarCompra);