
let produtos = JSON.parse(localStorage.getItem("carrinho")) || [];
const taxaEntrega = 2;

function mostrarProdutos() {
    const lista = document.getElementById("lista-produtos");

    if (!lista) return;

    lista.innerHTML = "";

    if (produtos.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
        atualizarTotal();
        return;
    }

    produtos.forEach((produto, index) => {
        lista.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">

                <div class="info">
                    <h3>${produto.nome}</h3>
                    <p>Preço: R$ ${Number(produto.preco).toFixed(2)}</p>

                    <p><strong>Acompanhamentos:</strong>
                    ${produto.adicionais && produto.adicionais.length > 0
                        ? produto.adicionais.join(", ")
                        : "Nenhum"}</p>

                    <div class="quantidade">
                        <button onclick="alterarQuantidade(${index}, -1)">-</button>
                        <span>${produto.quantidade}</span>
                        <button onclick="alterarQuantidade(${index}, 1)">+</button>
                    </div>

                    <button class="remover" onclick="removerProduto(${index})">
                        Remover
                    </button>
                </div>
            </div>`;
    });

    atualizarTotal();
}

function alterarQuantidade(index, valor) {
    produtos[index].quantidade += valor;

    if (produtos[index].quantidade <= 0) {
        produtos.splice(index, 1);
    }

    salvarCarrinho();
    mostrarProdutos();
}

function removerProduto(index) {
    produtos.splice(index, 1);

    salvarCarrinho();
    mostrarProdutos();
}

function atualizarTotal() {
    let subtotal = produtos.reduce((soma, produto) => {
        return soma + (Number(produto.preco) * Number(produto.quantidade));
    }, 0);

    let total = subtotal + taxaEntrega;

    document.getElementById("subtotal").innerText =
        "R$ " + subtotal.toFixed(2);

    document.getElementById("entrega").innerText =
        "R$ " + taxaEntrega.toFixed(2);

    document.getElementById("total").innerText =
        "R$ " + total.toFixed(2);
}

function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(produtos));
}

function finalizarCompra() {
    if (produtos.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Pedido pronto para finalização!");
}

mostrarProdutos();
