let operacionActual = '';     
let operacionAnterior = '';    
let operador = null;           
let reiniciarPantalla = false; 

const pantallaActual = document.getElementById('operacion-actual');
const pantallaAnterior = document.getElementById('operacion-anterior');

function actualizarPantalla() {
    pantallaActual.textContent = operacionActual || '0';
    pantallaAnterior.textContent = operacionAnterior || '0';
}

function agregarNumero(numero) {
    if (reiniciarPantalla) {
        operacionActual = '';
        reiniciarPantalla = false;
    }

    if (numero === '.' && operacionActual.includes('.')) return;


    if (operacionActual === '0') {
        operacionActual = numero;
    } else {
        operacionActual += numero;
    }

    actualizarPantalla();
}

function seleccionarOperacion(op) {
    if (operacionActual === '' && operacionAnterior === '') {
        return;
    }

    if (operacionActual === '' && operacionAnterior !== '') {
        operador = op;
        actualizarPantalla();
        return;
    }

    if (operacionAnterior !== '' && operacionActual !== '') {
        calcularResultado();
    }

    operacionAnterior = operacionActual;
    operacionActual = '';
    operador = op;
    reiniciarPantalla = false;
    actualizarPantalla();
}

function calcularResultado() {
    if (operador === null || operacionActual === '') {
        return;
    }

    const num1 = parseFloat(operacionAnterior);
    const num2 = parseFloat(operacionActual);
    let resultado = 0;

    switch (operador) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '×':
            resultado = num1 * num2;
            break;
        case '÷':
            if (num2 === 0) {
                resultado = 'Error: División por cero';
            } else {
                resultado = num1 / num2;
            }
            break;
        default:
            return;
    }

    operacionActual = resultado.toString();
    operacionAnterior = `${operacionAnterior} ${operador} ${num2} =`;
    operador = null;
    reiniciarPantalla = true;
    actualizarPantalla();
}

function limpiarTodo() {
    operacionActual = '';
    operacionAnterior = '';
    operador = null;
    reiniciarPantalla = false;
    actualizarPantalla();
}

function borrarUltimo() {
    if (reiniciarPantalla) {
        limpiarTodo();
        return;
    }
    operacionActual = operacionActual.slice(0, -1);
    actualizarPantalla();
}

document.querySelectorAll('.boton-numero').forEach(boton => {
    boton.addEventListener('click', () => {
        const numero = boton.getAttribute('data-numero');
        agregarNumero(numero);
    });
});

document.getElementById('btn-sumar').addEventListener('click', () => seleccionarOperacion('+'));
document.getElementById('btn-restar').addEventListener('click', () => seleccionarOperacion('-'));
document.getElementById('btn-multiplicar').addEventListener('click', () => seleccionarOperacion('×'));
document.getElementById('btn-dividir').addEventListener('click', () => seleccionarOperacion('÷'));

document.getElementById('btn-igual').addEventListener('click', calcularResultado);

document.getElementById('btn-limpiar').addEventListener('click', limpiarTodo);

document.getElementById('btn-borrar').addEventListener('click', borrarUltimo);

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        agregarNumero(e.key);
    } else if (e.key === '.') {
        agregarNumero('.');
    } else if (e.key === '+') {
        seleccionarOperacion('+');
    } else if (e.key === '-') {
        seleccionarOperacion('-');
    } else if (e.key === '*') {
        seleccionarOperacion('×');
    } else if (e.key === '/') {
        e.preventDefault();
        seleccionarOperacion('÷');
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calcularResultado();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        limpiarTodo();
    } else if (e.key === 'Backspace') {
        borrarUltimo();
    }
});

actualizarPantalla();