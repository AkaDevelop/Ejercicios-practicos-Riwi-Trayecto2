
const assert = require("node:assert/strict");
const Cola = require("../src/estructuras/Cola.js");

const cola = new Cola();

const turnos = [
    {
        mascota: "Lola",
        tutor: "Ana",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "Carlos",
        horaLlegada: "08:05",
        motivo: "Consulta general"
    },
    {
        mascota: "Mía",
        tutor: "Laura",
        horaLlegada: "08:10",
        motivo: "Control"
    },
    {
        mascota: "Rocky",
        tutor: "Pedro",
        horaLlegada: "08:15",
        motivo: "Dolor en una pata"
    },
    {
        mascota: "Luna",
        tutor: "María",
        horaLlegada: "08:20",
        motivo: "Vacunación"
    }
];

// 1. La cola comienza vacía.
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);

// 2. Encolamos los cinco turnos.
for (const turno of turnos) {
    cola.encolar(turno);
}

assert.equal(cola.estaVacia(), false);
assert.equal(cola.tamanio(), 5);
assert.deepEqual(cola.verFrente(), turnos[0]);

// 3. Desencolamos y comprobamos el orden FIFO.
for (const turnoEsperado of turnos) {
    const turnoAtendido = cola.desencolar();

    assert.deepEqual(turnoAtendido, turnoEsperado);
}

// 4. La cola debe quedar completamente vacía.
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

console.log("Todas las pruebas de la cola fueron exitosas.");

