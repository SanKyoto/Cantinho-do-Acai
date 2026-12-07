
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
        item.querySelector(".diminuir").addEventListener("click", () => alterarQuantidade(index, -1));
        item.querySelector(".aumentar").addEventListener("click", () => alterarQuantidade(index, 1));
        item.querySelector(".remover").addEventListener("click", () => removerProduto(index));
    });
    atualizarTotal();
}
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
function removerProduto(index) {
    if (!confirm("Deseja remover este produto?")) return;
    produtos.splice(index, 1);

    salvarCarrinho();
    mostrarProdutos();
}
function atualizarTotal() {
    let subtotal = produtos.reduce((soma, produto) => {
        return soma + (Number(produto.preco) * Number(produto.quantidade));
    }, 0);

    let entrega = produtos.length > 0 ? taxaEntrega : 0;
    let total = subtotal + entrega;

    document.getElementById("subtotal").innerText =
        "R$ " + subtotal.toFixed(2);

    document.getElementById("entrega").innerText =
        "R$ " + entrega.toFixed(2);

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
    const nome = prompt("Qual é o seu nome?");
    if (!nome || !nome.trim()) return;
    let mensagem = "NOVO PEDIDO\nCliente: " + nome.trim() + "\n\n";
    let total = taxaEntrega;
    for (let produto of produtos) {
        mensagem += produto.quantidade + "x " + produto.nome + "\n";
        mensagem += "Adicionais: " + (produto.adicionais || []).join(", ") + "\n\n";
        total += produto.preco * produto.quantidade;
    }
    mensagem += "Entrega: R$ " + taxaEntrega.toFixed(2) + "\nTotal: R$ " + total.toFixed(2);
    window.open("https://wa.me/5584996542947?text=" + encodeURIComponent(mensagem), "_blank", "noopener,noreferrer");
}
document.getElementById("finalizarCompra").addEventListener("click", finalizarCompra);
mostrarProdutos();