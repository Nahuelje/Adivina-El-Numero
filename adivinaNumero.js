console.log("El archivo adivinaNumero.js se ha cargado correctamente.");

// Generar un número aleatorio entre 1 y 100
const numeroAleatorio = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let numeroUsuario;

alert("¡Bienvenido al juego de adivinar el número!");
alert("He elegido un número entre 1 y 100. ¿Puedes adivinar cuál es?");

// Función para comenzar el juego
function adivinaNumero() {
    do {
        // Pedir al usuario un número
        numeroUsuario = parseInt(prompt("Ingresa tu número:"));
        intentos++;

        // Verificar si el número es mayor, menor o igual al número aleatorio
        if (numeroUsuario < numeroAleatorio) {
            alert("El número es mayor. ¡Intenta nuevamente!");
        } else if (numeroUsuario > numeroAleatorio) {
            alert("El número es menor. ¡Intenta nuevamente!");
        } else if (numeroUsuario === numeroAleatorio) {
            alert(`¡Felicidades! Adivinaste el número en ${intentos} intentos.`);
        } else {
            alert("Por favor, ingresa un número válido.");
        }
    } while (numeroUsuario !== numeroAleatorio);
}

// Iniciar el juego
adivinaNumero();

       