
// ======================================
// RECUPERAR PRODUTOS DO CARRINHO
// ======================================

let produtos = JSON.parse(
    localStorage.getItem("carrinho")
) || [];


// ======================================
// TAXA DE ENTREGA
// ======================================

const taxaEntrega = 0;


// ======================================
// MOSTRAR PRODUTOS NA TELA
// ======================================

function mostrarProdutos() {

    const lista = document.getElementById("lista-produtos");

    lista.innerHTML = "";

    // VERIFICA SE O CARRINHO ESTÁ VAZIO
    if (produtos.length === 0) {

        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";

        atualizarTotal();

        return;
    }

    // PERCORRE TODOS OS PRODUTOS
    produtos.forEach((produto, index) => {

        lista.innerHTML += `

            <div class="produto">

                <img src="${produto.imagem}" alt="${produto.nome}">

                <div class="info">

                    <h3>${produto.nome}</h3>

                    <p>Preço: R$ ${produto.preco.toFixed(2)}</p>

                    <!-- ACOMPANHAMENTOS -->
                    <p>
                        <strong>Acompanhamentos:</strong>
                        ${produto.adicionais.length > 0
                            ? produto.adicionais.join(", ")
                            : "Nenhum"}
                    </p>

                    <!-- QUANTIDADE -->
                    <div class="quantidade">

                        <button onclick="alterarQuantidade(${index}, -1)">
                            -
                        </button>

                        <span>${produto.quantidade}</span>

                        <button onclick="alterarQuantidade(${index}, 1)">
                            +
                        </button>

                    </div>

                    <!-- REMOVER PRODUTO -->
                    <button
                        class="remover"
                        onclick="removerProduto(${index})">

                        Remover

                    </button>

                </div>

            </div>

        `;

    });

    atualizarTotal();

}


// ======================================
// ALTERAR QUANTIDADE
// ======================================

function alterarQuantidade(index, valor) {

    produtos[index].quantidade += valor;

    // REMOVE SE CHEGAR A ZERO
    if (produtos[index].quantidade <= 0) {

        produtos.splice(index, 1);

    }

    salvarCarrinho();

    mostrarProdutos();

}


// ======================================
// REMOVER PRODUTO
// ======================================

function removerProduto(index) {

    produtos.splice(index, 1);

    salvarCarrinho();

    mostrarProdutos();

}


// ======================================
// CALCULAR VALORES
// ======================================

function atualizarTotal() {

    let subtotal = produtos.reduce((soma, produto) => {

        return soma + (
            produto.preco * produto.quantidade
        );

    }, 0);

    let total = subtotal + taxaEntrega;

    document.getElementById("subtotal").innerText =
        "R$ " + subtotal.toFixed(2);

    document.getElementById("entrega").innerText =
        "R$ " + taxaEntrega.toFixed(2);

    document.getElementById("total").innerText =
        "R$ " + total.toFixed(2);

}


// ======================================
// SALVAR ALTERAÇÕES
// ======================================

function salvarCarrinho() {

    localStorage.setItem(
        "carrinho",
        JSON.stringify(produtos)
    );

}


// ======================================
// FINALIZAR PEDIDO
// ======================================

function finalizarCompra() {

    if (produtos.length === 0) {

        alert("Seu carrinho está vazio!");

        return;

    }

    alert("Pedido pronto para finalização!");

}


// ======================================
// INICIAR CARRINHO
// ======================================

mostrarProdutos();
