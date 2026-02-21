// [DOC-10] 
const methodSelect = document.getElementById('cipher-method');
const shiftContainer = document.getElementById('shift-container');
const executeBtn = document.getElementById('execute-btn');
const inputTextEl = document.getElementById('input-text');
const alphabetEl = document.getElementById('custom-alphabet');
const actionTypeEl = document.getElementById('action-type');
const shiftAmountEl = document.getElementById('shift-amount');
const outputTextEl = document.getElementById('output-text');

// [DOC-11]
methodSelect.addEventListener('change', () => {
    if (methodSelect.value === 'atbash') {
        shiftContainer.style.display = 'none';
    } else {
        shiftContainer.style.display = 'block';
    }
});

// [DOC-12]
function procesarCesar(texto, alfabeto, desplazamiento, accion) {
    let resultado = "";
    const mod = alfabeto.length;
    
    // [DOC-13]
    let shift = accion === 'encrypt' ? desplazamiento : -desplazamiento;

    for (let i = 0; i < texto.length; i++) {
        let char = texto[i];
        let index = alfabeto.indexOf(char);

        // [DOC-14]
        if (index !== -1) {
            // [DOC-15] 
            let newIndex = (((index + shift) % mod) + mod) % mod;
            resultado += alfabeto[newIndex];
        } else {
            // [DOC-16]
            resultado += char;
        }
    }
    return resultado;
}

// [DOC-17] 
function procesarAtbash(texto, alfabeto) {
    let resultado = "";
    const mod = alfabeto.length;

    for (let i = 0; i < texto.length; i++) {
        let char = texto[i];
        let index = alfabeto.indexOf(char);

        if (index !== -1) {
            // [DOC-18]
            let newIndex = (mod - 1) - index;
            resultado += alfabeto[newIndex];
        } else {
            resultado += char;
        }
    }
    return resultado;
}

// [DOC-19]
executeBtn.addEventListener('click', () => {
    const texto = inputTextEl.value;
    const alfabeto = alphabetEl.value;
    const metodo = methodSelect.value;
    const accion = actionTypeEl.value;
   
    const desplazamiento = parseInt(shiftAmountEl.value, 10); 
    
    // [DOC-20]
    if (!alfabeto || alfabeto.length === 0) {
        alert("Error crítico: El alfabeto base no puede estar vacío.");
        return;
    }

    let resultadoFinal = "";

    // [DOC-21] 
    if (metodo === 'cesar') {
        resultadoFinal = procesarCesar(texto, alfabeto, desplazamiento, accion);
    } else if (metodo === 'atbash') {
        // [DOC-22]
        resultadoFinal = procesarAtbash(texto, alfabeto);
    }

    // [DOC-23] 
    outputTextEl.value = resultadoFinal;
});