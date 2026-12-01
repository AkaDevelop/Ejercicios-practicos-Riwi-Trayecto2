const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

// Datos de prueba
const A = { motivo: "Vacunación" };
const B = { motivo: "Control de peso" };
const C = { motivo: "Limpieza dental" };
const D = { motivo: "Desparasitación" };

// Construye una lista con una cantidad inicial de nodos
function crearLista(datos) {
    const lista = new ListaEnlazada();

    for (const dato of datos) {
        lista.agregarAlFinal(dato);
    }

    return lista;
}

// Comprueba referencias, tamaño y contenido
function verificarLista(lista, esperados) {
    assert.equal(lista.obtenerTamanio(), esperados.length);
    assert.equal(lista.estaVacia(), esperados.length === 0);

    if (esperados.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
    } else {
        assert.equal(lista.cabeza.dato, esperados[0]);
        assert.equal(lista.cola.dato, esperados[esperados.length - 1]);
        assert.equal(lista.cola.siguiente, null);

        // En una lista de un solo nodo, cabeza y cola son el mismo objeto
        if (esperados.length === 1) {
            assert.equal(lista.cabeza, lista.cola);
        }
    }

    assert.deepEqual(lista.aArreglo(), esperados);
}

// CASO 1: agregar al final de una lista vacía
{
    const lista = crearLista([]);

    lista.agregarAlFinal(A);

    verificarLista(lista, [A]);
    console.log("Caso 1 aprobado: final en lista vacía");
}

// CASO 2: agregar al final de una lista con un nodo
{
    const lista = crearLista([A]);

    lista.agregarAlFinal(B);

    verificarLista(lista, [A, B]);
    assert.equal(lista.cabeza.siguiente, lista.cola);

    console.log("Caso 2 aprobado: final en lista con un nodo");
}

// CASO 3: agregar al final de una lista con varios nodos
{
    const lista = crearLista([A, B, C]);

    lista.agregarAlFinal(D);

    verificarLista(lista, [A, B, C, D]);
    assert.equal(lista.cola.dato, D);

    console.log("Caso 3 aprobado: final en lista con varios nodos");
}

// CASO 4: agregar al inicio de una lista vacía
{
    const lista = crearLista([]);

    lista.agregarAlInicio(A);

    verificarLista(lista, [A]);

    console.log("Caso 4 aprobado: inicio en lista vacía");
}

// CASO 5: agregar al inicio de una lista con un nodo
{
    const lista = crearLista([A]);

    lista.agregarAlInicio(B);

    verificarLista(lista, [B, A]);
    assert.equal(lista.cabeza.siguiente, lista.cola);

    console.log("Caso 5 aprobado: inicio en lista con un nodo");
}

// CASO 6: agregar al inicio de una lista con varios nodos
{
    const lista = crearLista([A, B, C]);

    lista.agregarAlInicio(D);

    verificarLista(lista, [D, A, B, C]);
    assert.equal(lista.cola.dato, C);

    console.log("Caso 6 aprobado: inicio en lista con varios nodos");
}

// Prueba adicional: callback
{
    const lista = crearLista([A, B, C]);
    const motivos = [];

    lista.recorrer((dato) => {
        motivos.push(dato.motivo);
    });

    assert.deepEqual(motivos, [
        "Vacunación",
        "Control de peso",
        "Limpieza dental"
    ]);

    console.log("Prueba adicional aprobada: callback");
}

console.log("\nTodas las pruebas finalizaron correctamente.");