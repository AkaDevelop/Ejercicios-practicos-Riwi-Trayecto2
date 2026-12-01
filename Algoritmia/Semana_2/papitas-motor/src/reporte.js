
const RegistroClinico = require("./dominio/RegistroClinico.js");

// Crear el registro clínico
const registro = new RegistroClinico();

// Datos digitalizados
const atenciones = [
    // LOLA
    {
        mascota: "Lola (gata)",
        fecha: "02/02",
        motivo: "Vacunación anual",
        veterinario: "Dra. Ríos",
        costo: 85000
    },
    {
        mascota: "Lola (gata)",
        fecha: "15/03",
        motivo: "Control de peso",
        veterinario: "Dr. Gómez",
        costo: 40000
    },
    {
        mascota: "Lola (gata)",
        fecha: "20/05",
        motivo: "Limpieza dental",
        veterinario: "Dra. Ríos",
        costo: 150000
    },

    // TOBY
    {
        mascota: "Toby (perro)",
        fecha: "10/01",
        motivo: "Consulta por cojera",
        veterinario: "Dr. Gómez",
        costo: 60000
    },
    {
        mascota: "Toby (perro)",
        fecha: "12/01",
        motivo: "Radiografía de pata",
        veterinario: "Dr. Gómez",
        costo: 120000
    },
    {
        mascota: "Toby (perro)",
        fecha: "05/04",
        motivo: "Vacunación anual",
        veterinario: "Dra. Ríos",
        costo: 85000
    },

    // MÍA
    {
        mascota: "Mía (gata)",
        fecha: "18/02",
        motivo: "Esterilización",
        veterinario: "Dra. Ríos",
        costo: 280000
    },
    {
        mascota: "Mía (gata)",
        fecha: "25/02",
        motivo: "Control posquirúrgico",
        veterinario: "Dra. Ríos",
        costo: 0
    }
];

// Registrar todas las atenciones
for (const atencion of atenciones) {
    const { mascota, ...datosAtencion } = atencion;

    registro.registrarAtencion(mascota, datosAtencion);
}

// Formatear valores monetarios
function formatoCOP(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

// Generar reportes
console.log("======================================");
console.log("       PATITAS - HISTORIAL CLÍNICO");
console.log("======================================");

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);

    let total = 0;

    console.log(`\nPACIENTE: ${mascota}`);
    console.log("--------------------------------------");

    // Recorrer las atenciones e imprimirlas
    historial.recorrer((atencion) => {
        console.table({Fecha: `${atencion.fecha}`});
        console.table({Motivo: `${atencion.motivo}`});
        console.table({Veterinario: `${atencion.veterinario}`});
        console.table({Costo: `${formatoCOP(atencion.costo)}`});
        console.table("--------------------------------------");

        total += atencion.costo;
    });

    console.table({"Número de atenciones": `${historial.obtenerTamanio()}`});
    console.table({"Costo total": `${formatoCOP(total)}`});

    // Obtener última vacunación
    const vacunacion = registro.obtenerUltimaVacunacion(mascota);

    if (vacunacion !== null) {
        console.table(
            {"Última vacunación": `${vacunacion.fecha} - ${vacunacion.veterinario}`}
        );
    } else {
        console.table({"Última vacunación": "Sin registro"});
    }

    console.log("======================================");
}
