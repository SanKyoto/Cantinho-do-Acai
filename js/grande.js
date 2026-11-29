const escolhas=document.querySelectorAll('.creme, .sorvetes');

escolhas.forEach((checkbox)=>{

checkbox.addEventListener('change',()=>{

    const marcados = document.querySelectorAll('.creme:checked, .sorvetes:checked');

    if(marcados.length>6){
        checkbox.checked = false;
        alert('Você só pode selecionar até 6 opções entre cremes e sorvetes.');
    }
})
} );



const corbeturas=document.querySelectorAll('.coberturas');

corbeturas.forEach((checkbox)=>{
    
    checkbox.addEventListener('change',()=>{

        const marcados = document.querySelectorAll('.coberturas:checked');

        if(marcados.length>3){
            checkbox.checked = false;
            alert('Você só pode selecionar até 3 coberturas.');
        }
    })
} );

