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




// ======================================
// ADICIONAR PRODUTO AO CARRINHO
// ======================================

function adicionarCarrinho() {

    // INFORMAÇÕES DO AÇAÍ
    const nome = "Açaí";
    const preco = 12.00;
    const imagem = "img/acai300.png";

    // BUSCA TODAS AS CHECKBOX MARCADAS
    const selecionados = document.querySelectorAll(
        ".dec input[type='checkbox']:checked"
    );

    // ARMAZENA OS ACOMPANHAMENTOS ESCOLHIDOS
    const adicionais = [];

    selecionados.forEach(item => {

        // PEGA O TEXTO DO LABEL DA CHECKBOX
        const label = item.closest("label");

        if (label) {
            adicionais.push(label.textContent.trim());
        }

    });

    // RECUPERA OS PRODUTOS JÁ SALVOS
    let carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];

    // CRIA O NOVO PRODUTO
    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem,
        quantidade: 1,
        adicionais: adicionais
    };

    // ADICIONA O PRODUTO AO CARRINHO
    carrinho.push(produto);

    // SALVA NO LOCALSTORAGE
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    // LIMPA AS CHECKBOX SELECIONADAS
    selecionados.forEach(item => {
        item.checked = false;
    });

    alert("Açaí adicionado ao carrinho!");

}
