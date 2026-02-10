let tamañoTexto = parseInt(document.getElementById("valor").textContent);

const MIN = 10;
const MAX = 40;

const texto = document.getElementById("texto");
const btnMas = document.getElementById("btn-mas");
const btnMenos = document.getElementById("btn-menos");
const valor = document.getElementById("valor");

texto.style.fontSize = tamañoTexto + "px";

btnMas.addEventListener("click", function () {
    if (tamañoTexto < MAX) {
        tamañoTexto += 2;
        texto.style.fontSize = tamañoTexto + "px";
        valor.textContent = tamañoTexto;
    }
});

btnMenos.addEventListener("click", function () {
    if (tamañoTexto > MIN) {
        tamañoTexto -= 2;
        texto.style.fontSize = tamañoTexto + "px";
        valor.textContent = tamañoTexto;
    }
});
