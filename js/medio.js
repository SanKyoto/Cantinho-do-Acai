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

