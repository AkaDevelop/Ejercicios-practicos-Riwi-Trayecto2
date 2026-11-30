const { Nodo } = require("../src/estructuras/Nodo.js")


let veterinario_1 = {
    fecha: "15/03",
    veterinario: "Dr.Gomez",
    costo: 40000,
    motivo: "Control de peso"
}

let veterinario_2 = {
    fecha: "02/02",
    veterinario: "Dra.Ríos",
    costo: 85000,
    motivo: "Vacunacion"
}
let veterinario_3 = {
    fecha: "20/05",
    veterinario: "Dr.Ríos",
    costo: 150000,
    motivo: "Limpieza dental"
}
//Prueba#1: interiorizando concepto de listas enlazadas.
const testObject_1 = new Nodo(veterinario_1);
const testObject_2 = new Nodo(veterinario_2);
const testObject_3 = new Nodo(veterinario_3);

//Referencia del primer nodo
const cabeza = testObject_1;
let actual = cabeza;
let total = 0;

testObject_1.siguiente = testObject_2
testObject_2.siguiente = testObject_3


//Orden cronológico descendente.
console.table(testObject_2.siguiente.dato)
console.table(testObject_1.dato);
console.table(testObject_1.siguiente.dato)



console.log("||=== HISTORIAL CLÍNICO DE LOLA ===||");

while (actual !== null) {
    console.log("---------------------------------");
    console.table({
        Fecha: actual.dato.fecha,
        Motivo: actual.dato.motivo,
        Veterinario: actual.dato.veterinario,
        Costo: `$${actual.dato.costo.toLocaleString("es-CO")}`
    });

    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log("-------------------------");
console.table({"Costo total": `$${total.toLocaleString("es-CO")}`});