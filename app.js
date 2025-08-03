//variables
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


//funciones
function asignarTextoAElemento (elemento, texto){
    let elementoHtml = document.querySelector (elemento);
    elementoHtml.innerHTML= texto;
    return;
}
   function limpiarCaja () {
        // captura el valor a traves de query pero usansdo id
       document.querySelector ("#valorUsuario").value="";        
    }


function verificarIntentoUsuario() {

    let numeroDeUsuario = parseInt(document.getElementById(`valorUsuario`).value);

    if (isNaN(numeroDeUsuario)) {
        asignarTextoAElemento('p', 'Por favor, introduce un número válido');
        return;
    }
    if (numeroSecreto === numeroDeUsuario) {

        asignarTextoAElemento('p', `¡¡Felicitaciones, acertaste el número en ${intentos} ${(intentos === 1) ? "vez" : "veces"}!!`);
        document.getElementById("reiniciar").removeAttribute("disabled");


    } else if (numeroDeUsuario > numeroSecreto) {
        asignarTextoAElemento('p', 'El número secreto es menor');
    } else {
        asignarTextoAElemento('p', 'El número secreto es mayor');
    }
    intentos++;
    limpiarCaja();

}
 
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    //si el numero generado esta en la lista 
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoAElemento("p", "ya se sortearon todos los numeros posibles")
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales (){
    asignarTextoAElemento ("h1","El juego del numero Secreto");
    asignarTextoAElemento ("p",`Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    console.log(numeroSecreto);
    intentos=1;
}

function reiniciarJuego() {
    // limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalos de numeros
    condicionesIniciales();


    // deshabilitar el boton de nuevo juego
    document.getElementById("reiniciar").setAttribute("disabled", "true");


    //inicializar el numeroa de intento
    intentos = 1;
}
condicionesIniciales ();