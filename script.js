function tabuada(){
    let numero = Number(document.getElementById('number').value)
    let resultado = document.getElementById('resultado')
    let tabuada = document.getElementById('tabuada')
    
    tabuada.innerHTML = ''

    if(isNaN(numero) || numero == ''){
        resultado.innerHTML = `<p style="color:red">Enter valid number</p>`
    } else {
        for(let i = 1; i <= 10; i++){
            let tabuadaResultado = numero * i;
            let item = document.createElement('option');
            item.innerHTML = `${numero} X ${i} = ${tabuadaResultado}</p>`;
            tabuada.appendChild(item);

        }
    }
}
document.getElementById('submit').addEventListener('click', tabuada)
