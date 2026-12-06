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



const corbeturas = document.querySelectorAll('.coberturas');

corbeturas.forEach((checkbox) => {

    checkbox.addEventListener('change', () => {

        const marcados = document.querySelectorAll('.coberturas:checked');

        if (marcados.length > 2) {
            checkbox.checked = false;
            alert('Você só pode selecionar até 2 coberturas.');
        }
    })
});

const botao = document.querySelector("#enviarPedido");

botao.addEventListener("click", () => {

    const telefone = "5584996542947";

    let mensagem = "🍧 NOVO PEDIDO - CANTINHO DO AÇAÍ\n\n";

    const categorias = [
        { nome: "Cremes", classe: ".creme" },
        { nome: "Sorvetes", classe: ".sorvete" },
        { nome: "Acompanhamentos", classe: ".acompanhamento" },
        { nome: "Coberturas", classe: ".cobertura" }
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

    window.open(link, "_blank");

});