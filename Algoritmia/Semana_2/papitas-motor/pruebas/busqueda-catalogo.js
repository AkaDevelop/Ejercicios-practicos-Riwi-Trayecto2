
const assert = require("node:assert/strict");

const {
    catalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/catalogo.js");



// =====================================
// 1. BUSCAR SERVICIOS
// =====================================

// Servicio de una categoría del primer nivel.
assert.deepEqual(
    buscarServicio(catalogo, "Rabia"),
    { nombre: "Rabia", precio: 45000 }
);

// Servicio de una categoría profunda.
assert.deepEqual(
    buscarServicio(catalogo, "Gata"),
    { nombre: "Gata", precio: 280000 }
);

// Servicio inexistente.
assert.equal(
    buscarServicio(catalogo, "Peluquería"),
    null
);

// =====================================
// 2. RUTAS
// =====================================

assert.deepEqual(
    rutaDeServicio(catalogo, "Rabia"),
    ["Patitas", "Vacunas", "Rabia"]
);

assert.deepEqual(
    rutaDeServicio(catalogo, "Gata"),
    ["Patitas", "Cirugías", "Esterilización", "Gata"]
);

assert.equal(
    rutaDeServicio(catalogo, "Peluquería"),
    null
);

// =====================================
// 3. PRECIO DE PAQUETE
// =====================================

const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

assert.equal(precioPaquete(cirugias), 702000);

// Categoría vacía.
const categoriaVacia = {
    nombre: "Sin servicios",
    servicios: [],
    subcategorias: []
};

assert.equal(precioPaquete(categoriaVacia), 0);

// =====================================
// 4. SERVICIOS EN RANGO
// =====================================

const resultado = serviciosEnRango(catalogo, 80000, 150000);

assert.equal(resultado.length, 6);

assert.deepEqual(
    resultado.map(servicio => servicio.nombre),
    [
        "Consulta a domicilio",
        "Dermatología",
        "Cardiología",
        "Consulta oftalmológica",
        "Con anestesia",
        "Triple felina"
    ]
);

// Rango sin resultados.
assert.deepEqual(
    serviciosEnRango(categoriaVacia, 80000, 150000),
    []
);

console.log("Todas las pruebas del catálogo fueron exitosas.");

console.log("\nRuta de Gata:");
console.log(rutaDeServicio(catalogo, "Gata").join(" > "));

console.log("\nPaquete de Cirugías:");
console.log(`$${precioPaquete(cirugias).toLocaleString("es-CO")}`);

console.log("\nServicios entre $80.000 y $150.000:");
for (const servicio of resultado) {
    console.log(
        `${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`
    );
}

