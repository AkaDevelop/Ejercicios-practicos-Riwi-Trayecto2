const ventas = require("../../Reto_1/src/datos.js")

function clientesRecurrentesSet(ventas) {
    //Vamos creando dos sets mientras comparamos.
    //Por example si, en clientesVistos no esta el registro
    //Segun nombre del cliente agregamos el registro en ese array.
    //Pero si el cliente ya está en clientesVistos entonces, es recurrente.
    //Ahí entra recurrentes.add.. al finalizar el proceso lógico tendremos
    //La lista de recurrentes, clientes que hicieron más de una compra.


    const clientesVistos = new Set();
    const recurrentes = new Set();
    let cliente;

    for (const venta of ventas) {
        cliente = venta.cliente;
        if (clientesVistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            clientesVistos.add(cliente);
        }
    }

    return [...recurrentes];

}

function comprasPorCliente(ventas) {

}

function mejorSemanaBruta(dias, k) {

}

function mejorSemana(dias, k) {

}

function parMasCercano(precios, presupuesto) {

}

//Pruebas

console.table(clientesRecurrentesSet(ventas))