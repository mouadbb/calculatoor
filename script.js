
const container = document.getElementById('container');
const zaja = document.getElementById('zaja');
container.addEventListener('click', (e) => {
    if (e.target.nodeName == 'BUTTON') {
        switch (e.target.textContent) {
        case 'c':
        clear();
        break;
       case 'del':
       deleteOneValue();
       break;
       case '=':
       evaluate();
       break;
       default :
       addToZaja(e.target.textContent);
        }  
        }
        });

function clear(){
    zaja.textContent='';
}
function addToZaja(value) {
    zaja.textContent = zaja.textContent + value ;
}
function deleteOneValue( ){
    let currentConent = zaja.textContent;
    zaja.textContent = currentConent.substring(
        0, currentConent.length - 1
    );   
}
function evaluate() {
    try {
        let calculation = math.evaluate(zaja.textContent);
        zaja.textContent = calculation;
    } catch (error) {
        zaja.textContent = "invalid operation";
        console.error(error)

    }
    
}

