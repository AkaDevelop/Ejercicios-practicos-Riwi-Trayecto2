const ventas = require("../../Reto_1/src/datos.js")
const { generarVentas } = require("../../Reto_2/src/generador.js")
const { clientesRecurrentes } = require("../../Reto_2/src/generador.js")
const catalogo = require("../src/catalogo.js")

const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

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
    //Esta funcion tiene la misma lógica que la anterior.
    //Si el registro existe en map le sumamos uno a la cantidad.
    //Si no entonces agregamos el nombre del cliente y la cantidad.
    const compras = new Map();
    let cliente;
    for (const venta of ventas) {
        cliente = venta.cliente;
        if (compras.has(cliente)) {
            compras.set(
                cliente,
                compras.get(cliente) + venta.cantidad
            );
        } else {
            compras.set(cliente, venta.cantidad);
        }
    }

    return compras;
}

function mejorSemanaBruta(dias, k) {
    if (k <= 0 || k > dias.length) {
        return null;
    }

    let mejorTotal = null;
    let mejorInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;

        for (let j = i; j < i + k; j++) {
            total += dias[j];
        }

        if (total > mejorTotal) {
            mejorTotal = total;
            mejorInicio = i;
        }
    }
    return {
        total: mejorTotal,
        diaInicio: mejorInicio + 1
    };
}

function mejorSemana(dias, k) {

    if (k <= 0 || k > dias.length) {
        return null;
    }

    let totalActual = 0;

    for (let i = 0; i < k; i++) {

        totalActual += dias[i];

    }

    let mejorTotal = totalActual;
    let mejorInicio = 0;

    // Desplazar la ventana.
    for (let i = k; i < dias.length; i++) {

        totalActual += dias[i] - dias[i - k];

        if (totalActual > mejorTotal) {

            mejorTotal = totalActual;
            mejorInicio = i - k + 1;

        }

    }

    return {
        total: mejorTotal,
        diaInicio: mejorInicio + 1
    };

}

function parMasCercano(precios, presupuesto) {

    if (precios.length < 2) {
        return null;
    }
    const ordenados = [...precios].sort(
        (a, b) => a.precio - b.precio
    );

    let izquierda = 0;
    let derecha = ordenados.length - 1;

    let mejorPar = null;
    let mejorSuma = -Infinity;

    while (izquierda < derecha) {

        const productoIzquierda = ordenados[izquierda];
        const productoDerecha = ordenados[derecha];

        const suma =
            productoIzquierda.precio +
            productoDerecha.precio;

        if (suma > presupuesto) {

            derecha--;

        } else {

            if (suma > mejorSuma) {

                mejorSuma = suma;

                mejorPar = [
                    productoIzquierda,
                    productoDerecha
                ];

            }

            izquierda++;

        }

    }
    return mejorPar;
}
function comboRegalo(catalogo, valor) {
    //Usamos un ciclo anidado ya que necesitamos comparar
    //Primer producto con el que le sigue y así sucesivamente.
    //Con j podemos ir una posición adelante de la que lleva i.
    //Por eso j = 1 + i. Luego ya podemos entrar a las psiciones
    //Una vez tenemos cada producto a comparar, condicionamos
    //Que la suma total de esos dos productos, sean igual
    //Al valor que se le asignó al parametro de la función.
    //Si es así, retornamos entonces los 2 productos.
    for (let i = 0; i < catalogo.length; i++) {

        for (let j = i + 1; j < catalogo.length; j++) {

            const producto1 = catalogo[i];
            const producto2 = catalogo[j];

            if (producto1.precio + producto2.precio === valor) {

                return [producto1, producto2];

            }

        }

    }

    return null;

}

function productoEstrellaPorCiudad(ventas) {

    const ciudades = new Map();

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim().toLowerCase();
        const producto = venta.producto;

        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }
        const productos = ciudades.get(ciudad);

        if (productos.has(producto)) {
            productos.set(
                producto,
                productos.get(producto) + 1
            );
        } else {
            productos.set(producto, 1);
        }

    }

    const resultado = [];

    for (const [ciudad, productos] of ciudades) {
        let productoEstrella = null;
        let frecuenciaMaxima = 0;
        for (const [producto, frecuencia] of productos) {
            if (frecuencia > frecuenciaMaxima) {
                productoEstrella = producto;
                frecuenciaMaxima = frecuencia;
            }
        }

        resultado.push({
            ciudad,
            producto: productoEstrella,
            frecuencia: frecuenciaMaxima
        });

    }
    return resultado;

}

function primerClienteUnico(ventas) {
    const frecuencias = new Map();

    for (const venta of ventas) {

        const cliente = venta.cliente;

        if (frecuencias.has(cliente)) {
            frecuencias.set(
                cliente,
                frecuencias.get(cliente) + 1
            );
        } else {

            frecuencias.set(cliente, 1);
        }

    }

    for (const venta of ventas) {
        const cliente = venta.cliente;
        if (frecuencias.get(cliente) === 1) {
            return cliente;
        }

    }

    return null;

}

//Pruebas
function ordenarClientes(clientes) {
    return [...clientes].sort();
}

function compararResultados(original, optimizado) {
    const resultadoOriginal = ordenarClientes(original);
    const resultadoOptimizado = ordenarClientes(optimizado);
    //Se formatearon a JSON para evitar diferencias en el Type
    //Y poder hacer una comparación extricta.
    return JSON.stringify(resultadoOriginal) ===
        JSON.stringify(resultadoOptimizado);

}
/*
const resultadoOriginal = clientesRecurrentes(ventas);
const resultadoSet = clientesRecurrentesSet(ventas);
const resultadoMap = comprasPorCliente(ventas);
const bigData = generarVentas(100);
*/
/*
console.log(
    "Original vs Set:",
    compararResultados(resultadoOriginal, resultadoSet)
);
console.log(
    "Original vs Map:",
    compararResultados(resultadoOriginal, resultadoMap) //Da false porque recurrentes son registros repetidos, y donde usamos MAP son las cantidad de compras hechas.. Entonces puede que un cliente hizo 3 compras un mismo día y nunca volvio a comprar... Ahí ya no es recurrente.
);
console.log(
    "Set vs Map:",
    compararResultados(resultadoSet, resultadoMap)
);
console.table(clientesRecurrentesSet(ventas));
console.table(comprasPorCliente(ventas));
//console.table(clientesRecurrentesMap(ventas));
console.table(clientesRecurrentesSet(bigData));
console.table(comprasPorCliente(bigData));
//console.table(clientesRecurrentesMap(bigData));*/

function medirRendimiento() {
    //Se hizo esta función con GPT para realizar las pruebas.
    const cantidades = [1000, 10000, 100000];

    for (const cantidad of cantidades) {

        console.log(`\n========== ${cantidad} VENTAS ==========`);

        const ventasGeneradas = generarVentas(cantidad);

        // Versión original: limitar a 1.000 inicialmente.
        if (cantidad === 1000) {

            console.time("Original");

            const resultadoOriginal =
                clientesRecurrentes(ventasGeneradas);

            console.timeEnd("Original");

            console.log(
                "Clientes encontrados:",
                resultadoOriginal.length
            );

        }

        // Versión Set
        console.time("Set");

        const resultadoSet =
            clientesRecurrentesSet(ventasGeneradas);

        console.timeEnd("Set");

        // Versión Map
        console.time("Map");

        const resultadoMap =
            comprasPorCliente(ventasGeneradas);

        console.timeEnd("Map");

        console.log(
            "Resultados equivalentes:",
            compararResultados(resultadoSet, resultadoMap)
        );

        console.log(
            "Clientes encontrados:",
            resultadoSet.length
        );

    }

}
console.table(comboRegalo(catalogo, 68000));
console.table({ "Total de clientes únicos:": comprasPorCliente(ventas).size });
console.table(productoEstrellaPorCiudad(ventas));
console.table({ "Primer cliente único": primerClienteUnico(ventas) });
medirRendimiento();
console.time("Bruta")

console.table(mejorSemanaBruta(ventasDiarias, 20));
console.timeEnd("Bruta")
console.time("Optimizado");
console.table(mejorSemana(ventasDiarias, 20));
console.timeEnd("Optimizado")
console.table(parMasCercano(catalogo, 85000));