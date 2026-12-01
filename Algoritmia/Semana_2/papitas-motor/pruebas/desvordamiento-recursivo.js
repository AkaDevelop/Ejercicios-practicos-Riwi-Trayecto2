const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

const historial = new ListaEnlazada();

console.log("Generando 100.000 atenciones...");

for (let i = 1; i <= 100000; i++) {
    historial.agregarAlFinal({
        motivo: `Atención ${i}`,
        costo: 1000
    });
}

console.log("Tamaño iterativo:", historial.obtenerTamanio());

try {
    console.log("Calculando tamaño recursivo...");

    const resultado = historial.tamanioRecursivo();

    console.log("Tamaño recursivo:", resultado);
} catch (error) {
    if (error instanceof RangeError) {
        console.log("Se produjo un desbordamiento de pila:");
        console.log(error.message);
    } else {
        throw error;
    }
}