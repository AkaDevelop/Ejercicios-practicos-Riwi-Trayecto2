
const assert = require("node:assert/strict");

const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const Editor = require("../src/dominio/Editor.js");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = {
    fecha: "02/02",
    motivo: "Vacunación",
    costo: 85000
};

const B = {
    fecha: "15/03",
    motivo: "Control de peso",
    costo: 40000
};

const C = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    costo: 150000
};

const mascota = "Lola";

// Ayudante para inspeccionar las pilas.
// Devuelve los elementos desde el tope hacia abajo.
function contenidoPila(pila) {
    const elementos = [];
    let actual = pila.tope;

    while (actual !== null) {
        const accion = actual.dato;

        elementos.push(
            `${accion.tipo} ${accion.atencion.motivo}`
        );

        actual = actual.siguiente;
    }

    return elementos;
}

function mostrarEstado(paso) {
    const historial = registro.obtenerHistorial(mascota);

    const atenciones = historial
        ? historial.aArreglo().map(atencion => atencion.motivo)
        : [];

    console.log(`\n${paso}`);
    console.log("Historial:", atenciones);
    console.log("Deshacer:", contenidoPila(editor.pilaDeshacer));
    console.log("Rehacer:", contenidoPila(editor.pilaRehacer));
}

// 1. Agregar A.
editor.agregar(mascota, A);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A]
);
mostrarEstado("1. Agregar A");

// 2. Agregar B.
editor.agregar(mascota, B);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A, B]
);
mostrarEstado("2. Agregar B");

// 3. Eliminar A.
const eliminado = editor.eliminar(
    mascota,
    atencion => atencion === A
);

assert.equal(eliminado, A);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [B]
);
mostrarEstado("3. Eliminar A");

// 4. Deshacer la eliminación de A.
assert.equal(editor.deshacer(), true);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A, B]
);
mostrarEstado("4. Deshacer");

// 5. Deshacer el agregado de B.
assert.equal(editor.deshacer(), true);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A]
);
mostrarEstado("5. Deshacer");

// 6. Rehacer el agregado de B.
assert.equal(editor.rehacer(), true);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A, B]
);
mostrarEstado("6. Rehacer");

// 7. Agregar C.
// Esto debe limpiar la pila de rehacer.
editor.agregar(mascota, C);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A, B, C]
);
assert.equal(editor.pilaRehacer.estaVacia(), true);
mostrarEstado("7. Agregar C");

// 8. Intentar rehacer.
// No debe hacer nada.
assert.equal(editor.rehacer(), false);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A, B, C]
);
mostrarEstado("8. Rehacer");

// Comprobaciones finales.
assert.equal(editor.deshacer(), true);
assert.deepEqual(
    registro.obtenerHistorial(mascota).aArreglo(),
    [A, B]
);

console.log("\nTodas las pruebas del editor fueron exitosas.");
