// ELEMENTOS HTML

const botonJugar = document.getElementById("jugar");

const opciones = document.getElementById("opciones");

const imagenJugador = document.getElementById("imagenJugador");

const imagenCPU = document.getElementById("imagenCPU");

const resultado = document.getElementById("resultado");


const botonPiedra = document.getElementById("piedra");

const botonPapel = document.getElementById("papel");

const botonTijera = document.getElementById("tijera");


const opcionesJuego = ["piedra", "papel", "tijera"];


botonJugar.addEventListener("click", function(){

    opciones.style.display = "block";

    resultado.textContent = "Elige una opción";

});


function jugar(eleccionJugador){


    imagenJugador.src = `src/${eleccionJugador}.png`;

    resultado.textContent = "La CPU está pensando...";


    const animacion = setInterval(function(){

        const numeroRandom = Math.floor(Math.random() * 3);

        const opcionRandom = opcionesJuego[numeroRandom];

        imagenCPU.src = `src/${opcionRandom}.png`;

    }, 100);

    setTimeout(function(){

        clearInterval(animacion);


        const numeroFinal = Math.floor(Math.random() * 3);

        const eleccionCPU = opcionesJuego[numeroFinal];

        imagenCPU.src = `src/${eleccionCPU}.png`;


        if(eleccionJugador === eleccionCPU){

            resultado.textContent = "Empate";

        }

        else if(

            (eleccionJugador === "piedra" && eleccionCPU === "tijera") ||

            (eleccionJugador === "papel" && eleccionCPU === "piedra") ||

            (eleccionJugador === "tijera" && eleccionCPU === "papel")

        ){

            resultado.textContent = "Ganaste";

        }

        else{

            resultado.textContent = "Perdiste";

        }

    }, 2000);

}


botonPiedra.addEventListener("click", function(){

    jugar("piedra");

});

botonPapel.addEventListener("click", function(){

    jugar("papel");

});

botonTijera.addEventListener("click", function(){

    jugar("tijera");

});