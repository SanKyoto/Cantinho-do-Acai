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
// Monta a mensagem do pedido
const botaoPedido = document.querySelector("#enviarpedido");
botaoPedido.addEventListener("click", () => {
    const nomeCliente = prompt("Qual é o seu nome?");
    if (!nomeCliente || nomeCliente.trim() === "") {
        return;
    }
    const telefone = "5584996542947";
    let mensagem = "NOVO PEDIDO - AÇAÍ TRADICIONAL\nValor: R$ 12,00\n\n";
    mensagem += "Cliente: " + nomeCliente.trim() + "\n\n";
    const categorias = [
        { nome: "Cremes", classe: ".creme" },
        { nome: "Sorvetes", classe: ".sorvetes" },
        { nome: "Acompanhamentos", classe: ".acompanhamentos" },
        { nome: "Coberturas", classe: ".coberturas" }
    ];
    categorias.forEach((categoria) => {
        const selecionados = document.querySelectorAll(
            categoria.classe + ":checked"
        );
        mensagem += categoria.nome + ":\n";
        selecionados.forEach((item) => {
            mensagem += "- " + item.parentElement.textContent.trim() + "\n";
        });
        mensagem += "\n";
    });
    const link = "https://wa.me/" + telefone + "?text=" + encodeURIComponent(mensagem);
    window.open(link, "_blank", "noopener,noreferrer");
});