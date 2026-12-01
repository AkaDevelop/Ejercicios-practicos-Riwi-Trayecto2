const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");




const A = { motivo: "Vacunación", fecha: "02/02" };
const B = { motivo: "Control de peso", fecha: "15/03" };
const C = { motivo: "Limpieza dental", fecha: "20/05" };
const D = { motivo: "Desparasitación", fecha: "10/04" };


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



// Construye una lista a partir de datos
function crearLista(datos) {
    const lista = new ListaEnlazada();

    for (const dato of datos) {
        lista.agregarAlFinal(dato);
    }

    return lista;
}

// Comprueba contenido, referencias y tamaño
function verificarLista(lista, esperados) {
    assert.deepEqual(lista.aArreglo(), esperados);
    assert.equal(lista.obtenerTamanio(), esperados.length);
    assert.equal(lista.estaVacia(), esperados.length === 0);

    if (esperados.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
    } else {
        assert.equal(lista.cabeza.dato, esperados[0]);
        assert.equal(lista.cola.dato, esperados[esperados.length - 1]);
        assert.equal(lista.cola.siguiente, null);
    }

    if (esperados.length === 1) {
        assert.equal(lista.cabeza, lista.cola);
    }
}

// CASO 1: eliminar en una lista vacía
{
    const lista = crearLista([]);

    const eliminado = lista.eliminar(
        dato => dato.motivo === "Vacunación"
    );

    assert.equal(eliminado, null);
    verificarLista(lista, []);

    console.log("Caso 1 aprobado: eliminar en lista vacía");
}

// CASO 2: eliminar el único nodo
{
    const lista = crearLista([A]);

    const eliminado = lista.eliminar(
        dato => dato.motivo === "Vacunación"
    );

    assert.equal(eliminado, A);
    verificarLista(lista, []);

    console.log("Caso 2 aprobado: eliminar único nodo");
}

// CASO 3: eliminar la cabeza
{
    const lista = crearLista([A, B, C]);

    const eliminado = lista.eliminar(
        dato => dato.motivo === "Vacunación"
    );

    assert.equal(eliminado, A);
    verificarLista(lista, [B, C]);

    console.log("Caso 3 aprobado: eliminar cabeza");
}

// CASO 4: eliminar la cola
{
    const lista = crearLista([A, B, C]);

    const eliminado = lista.eliminar(
        dato => dato.motivo === "Limpieza dental"
    );

    assert.equal(eliminado, C);
    verificarLista(lista, [A, B]);

    assert.equal(lista.cola.dato, B);
    assert.equal(lista.cola.siguiente, null);

    console.log("Caso 4 aprobado: eliminar cola");
}

// CASO 5: eliminar un dato inexistente
{
    const lista = crearLista([A, B, C]);

    const cabezaAnterior = lista.cabeza;
    const colaAnterior = lista.cola;
    const tamanioAnterior = lista.tamanio;

    const eliminado = lista.eliminar(
        dato => dato.motivo === "Cirugía"
    );

    assert.equal(eliminado, null);

    verificarLista(lista, [A, B, C]);

    assert.equal(lista.cabeza, cabezaAnterior);
    assert.equal(lista.cola, colaAnterior);
    assert.equal(lista.tamanio, tamanioAnterior);

    console.log("Caso 5 aprobado: dato inexistente");
}

// CASO 6: insertar después de la cola
{
    const lista = crearLista([A, B, C]);

    const insertado = lista.insertarDespuesDe(
        dato => dato.motivo === "Limpieza dental",
        D
    );

    assert.equal(insertado, true);
    verificarLista(lista, [A, B, C, D]);

    assert.equal(lista.cola.dato, D);
    assert.equal(lista.cola.siguiente, null);

    console.log("Caso 6 aprobado: insertar después de la cola");
}

// PRUEBA ADICIONAL: búsqueda
{
    const lista = crearLista([A, B, C]);

    const encontrado = lista.buscar(
        dato => dato.motivo === "Control de peso"
    );

    assert.equal(encontrado, B);

    const inexistente = lista.buscar(
        dato => dato.motivo === "Cirugía"
    );

    assert.equal(inexistente, null);

    console.log("Prueba adicional aprobada: búsqueda");
}

// PRUEBA ADICIONAL: insertar después de un nodo intermedio
{
    const lista = crearLista([A, B, C]);

    const insertado = lista.insertarDespuesDe(
        dato => dato.motivo === "Control de peso",
        D
    );

    assert.equal(insertado, true);
    verificarLista(lista, [A, B, D, C]);

    console.log("Prueba adicional aprobada: inserción intermedia");
}


console.log("\nTodas las pruebas finalizaron correctamente.");