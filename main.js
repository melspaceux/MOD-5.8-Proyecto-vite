import './style.css';

let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let contadorIntentos = 0;

const inputNumero = document.getElementById('numero');
const botonAdivinar = document.getElementById('adivinar');
const mensaje = document.getElementById('mensaje');
const displayIntentos = document.getElementById('intentos');
const botonReiniciar = document.getElementById('reiniciar');

function actualizarMensaje(texto, color) {
    mensaje.textContent = texto;
    mensaje.style.color = color;
}

botonAdivinar.addEventListener('click', () => {
    const numeroJugador = parseInt(inputNumero.value);

    if (isNaN(numeroJugador) || numeroJugador < 1 || numeroJugador > 100) {
        actualizarMensaje('Por favor, ingresa un número válido entre 1 y 100.', 'red');
        return;
    }

    contadorIntentos++;
    displayIntentos.textContent = `Intentos: ${contadorIntentos}`;

    if (numeroJugador === numeroSecreto) {
        actualizarMensaje('¡Felicidades! ¡Adivinaste el número!', 'green');
        botonAdivinar.disabled = true;
        botonReiniciar.style.display = 'inline-block';
    } else if (numeroJugador < numeroSecreto) {
        actualizarMensaje('El número es más alto.', 'orange');
    } else {
        actualizarMensaje('El número es más bajo.', 'orange');
    }
    
    inputNumero.value = '';
    inputNumero.focus();
});

botonReiniciar.addEventListener('click', () => {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    contadorIntentos = 0;
    displayIntentos.textContent = 'Intentos: 0';
    actualizarMensaje('', 'black');
    botonAdivinar.disabled = false;
    botonReiniciar.style.display = 'none';
    inputNumero.value = '';
});
