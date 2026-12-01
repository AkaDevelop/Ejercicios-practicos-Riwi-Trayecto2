
const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

// =====================================
// 1. CONTAR SERVICIOS
// =====================================

function contarServicios(categoria) {
    // Contamos los servicios de la categoría actual.
    let total = categoria.servicios.length;

    // Sumamos los servicios de todas sus subcategorías.
    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

// =====================================
// 2. LISTAR CATÁLOGO
// =====================================

function listarCatalogo(categoria, nivel = 0) {
    const sangria = "  ".repeat(nivel);

    console.log(`${sangria}${categoria.nombre}`);

    // Mostrar los servicios de la categoría actual.
    for (const servicio of categoria.servicios) {
        const precio = servicio.precio.toLocaleString("es-CO");

        console.log(
            `${sangria}  - ${servicio.nombre}: $${precio}`
        );
    }

    // Recorrer las subcategorías con un nivel adicional.
    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

// =====================================
// 3. CALCULAR PROFUNDIDAD
// =====================================

function profundidad(categoria) {
    // Caso base: una categoría sin subcategorías tiene nivel 1.
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let profundidadMaxima = 0;

    // Buscar la subcategoría con mayor profundidad.
    for (const subcategoria of categoria.subcategorias) {
        const profundidadActual = profundidad(subcategoria);

        if (profundidadActual > profundidadMaxima) {
            profundidadMaxima = profundidadActual;
        }
    }

    // Sumamos el nivel de la categoría actual.
    return 1 + profundidadMaxima;
}


// =====================================
// 4. BUSCAR UN SERVICIO
// =====================================

function buscarServicio(categoria, nombre) {
    // Buscar primero en los servicios de la categoría actual.
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    // Si no está aquí, buscar en las subcategorías.
    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        // Retorno temprano: no seguimos buscando.
        if (encontrado !== null) {
            return encontrado;
        }
    }

    // Ninguna categoría contiene el servicio.
    return null;
}

// =====================================
// 5. OBTENER LA RUTA DE UN SERVICIO
// =====================================

function rutaDeServicio(categoria, nombre, rutaActual = []) {
    // Construimos la ruta hasta la categoría actual.
    const ruta = [...rutaActual, categoria.nombre];

    // Comprobamos los servicios de esta categoría.
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [...ruta, servicio.nombre];
        }
    }

    // Buscamos en las subcategorías.
    for (const subcategoria of categoria.subcategorias) {
        const rutaEncontrada = rutaDeServicio(
            subcategoria,
            nombre,
            ruta
        );

        if (rutaEncontrada !== null) {
            return rutaEncontrada;
        }
    }

    return null;
}

// =====================================
// 6. SUMAR PRECIOS RECURSIVAMENTE
// =====================================

function sumarPrecios(categoria) {
    let total = 0;

    // Sumar servicios de la categoría actual.
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    // Sumar servicios de todas las subcategorías.
    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

// =====================================
// 7. CALCULAR PRECIO DEL PAQUETE
// =====================================

function precioPaquete(categoria) {
    const subtotal = sumarPrecios(categoria);

    // Aplicar el descuento una sola vez.
    const descuento = subtotal * 0.10;

    return subtotal - descuento;
}

// =====================================
// 8. BUSCAR SERVICIOS EN UN RANGO
// =====================================

function serviciosEnRango(categoria, min, max) {
    const encontrados = [];

    // Revisar servicios de la categoría actual.
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    // Buscar en todas las subcategorías.
    for (const subcategoria of categoria.subcategorias) {
        const resultado = serviciosEnRango(
            subcategoria,
            min,
            max
        );

        encontrados.push(...resultado);
    }

    return encontrados;
}



// =====================================
// PRUEBAS DEL CATÁLOGO ORIGINAL
// =====================================

console.log("========== CATÁLOGO ORIGINAL ==========");

console.log(
    "Cantidad de servicios:",
    contarServicios(catalogo)
);

console.log(
    "Profundidad:",
    profundidad(catalogo)
);

console.log("\nListado:");

listarCatalogo(catalogo);

// =====================================
// AGREGAR NUEVA SUBCATEGORÍA
// =====================================

const especializada = catalogo.subcategorias
    .find(categoria => categoria.nombre === "Consultas")
    .subcategorias
    .find(categoria => categoria.nombre === "Especializada");

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [
        { nombre: "Consulta oftalmológica", precio: 120000 }
    ],
    subcategorias: []
});

// =====================================
// PRUEBAS CON LA NUEVA CATEGORÍA
// =====================================

console.log("\n========== CATÁLOGO ACTUALIZADO ==========");

console.log(
    "Cantidad de servicios:",
    contarServicios(catalogo)
);

console.log(
    "Profundidad:",
    profundidad(catalogo)
);

console.log("\nListado actualizado:");

listarCatalogo(catalogo);


module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};
