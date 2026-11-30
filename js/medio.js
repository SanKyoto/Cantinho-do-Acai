const escolhas=document.querySelectorAll('.creme, .sorvetes');

escolhas.forEach((checkbox)=>{

checkbox.addEventListener('change',()=>{

    const marcados = document.querySelectorAll('.creme:checked, .sorvetes:checked');

    if(marcados.length>4){
        checkbox.checked = false;
        alert('Você só pode selecionar até 4 opções entre cremes e sorvetes.');
    }
})
} );


const acompanhamentos=document.querySelectorAll('.acompanhamentos');

acompanhamentos.forEach((checkbox)=>{
    
    checkbox.addEventListener('change',()=>{

        const marcados = document.querySelectorAll('.acompanhamentos:checked');

        if(marcados.length>7){
            checkbox.checked = false;
            alert('Você só pode selecionar até 7 acompanhamentos.');
        }
    })
} );



const corbeturas=document.querySelectorAll('.coberturas');

corbeturas.forEach((checkbox)=>{
    
    checkbox.addEventListener('change',()=>{

        const marcados = document.querySelectorAll('.coberturas:checked');

        if(marcados.length>2){
            checkbox.checked = false;
            alert('Você só pode selecionar até 2 coberturas.');
        }
    })
} );

const botao = document.querySelector("#enviarPedido");

botao.addEventListener("click", () => {

    const telefone = "5584998444114";

    const cremes = document.querySelectorAll(".creme:checked");
    const sorvetes = document.querySelectorAll(".sorvete:checked");
    const acompanhamentos = document.querySelectorAll(".acompanhamento:checked");
    const coberturas = document.querySelectorAll(".cobertura:checked");

    let mensagem = "🍧 NOVO PEDIDO - CANTINHO DO AÇAÍ\n\n";

    mensagem += "Cremes:\n";

    cremes.forEach((item) => {
        mensagem += "- " + item.closest("label").textContent.trim() + "\n";
    });

    mensagem += "\nSorvetes:\n";

    sorvetes.forEach((item) => {
        mensagem += "- " + item.closest("label").textContent.trim() + "\n";
    });

    mensagem += "\nAcompanhamentos:\n";

    acompanhamentos.forEach((item) => {
        mensagem += "- " + item.closest("label").textContent.trim() + "\n";
    });

    mensagem += "\nCoberturas:\n";

    coberturas.forEach((item) => {
        mensagem += "- " + item.closest("label").textContent.trim() + "\n";
    });

    const link = "https://wa.me/" + telefone + "?text=" + encodeURIComponent(mensagem);

    window.open(link, "_blank");

});