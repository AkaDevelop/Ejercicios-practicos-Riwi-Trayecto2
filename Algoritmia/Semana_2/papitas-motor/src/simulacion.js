
const Recepcion = require("./dominio/Recepcion.js");
const RegistroClinico = require("./dominio/RegistroClinico.js");
const Editor = require("./dominio/Editor.js");
const {ejecutarPrueba} = require("../demo.js")
const resultados = [];

let indiceLlegadas = 0;
let tiempoActual = 0;
let turnoActual = null;
let tiempoFinalizacion = null;



const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const DURACION_ATENCION = 20;

const llegadas = [
    {
        mascota: "Toby",
        horaLlegada: 0,
        tipo: "General",
        motivo: "Control de vacunas"
    },
    {
        mascota: "Max",
        horaLlegada: 5,
        tipo: "General",
        motivo: "Revisión de piel"
    },
    {
        mascota: "Luna",
        horaLlegada: 10,
        tipo: "Urgencia",
        motivo: "Intoxicación"
    },
    {
        mascota: "Simón",
        horaLlegada: 20,
        tipo: "General",
        motivo: "Corte de uñas"
    },
    {
        mascota: "Kira",
        horaLlegada: 25,
        tipo: "Urgencia",
        motivo: "Herida en pata"
    },
    {
        mascota: "Nala",
        horaLlegada: 40,
        tipo: "General",
        motivo: "Desparasitación"
    },
    {
        mascota: "Rocky",
        horaLlegada: 60,
        tipo: "Urgencia",
        motivo: "Dificultad para respirar"
    }
];

function formatearHora(minutos) {
    const horaBase = 8 * 60;
    const total = horaBase + minutos;

    const horas = Math.floor(total / 60);
    const minutosRestantes = total % 60;

    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`;
}


// Simulación por eventos.
while (
    indiceLlegadas < llegadas.length ||
    recepcion.hayTurnosEsperando() ||
    turnoActual !== null
) {
    // Registrar todas las llegadas ocurridas hasta el momento.
    while (
        indiceLlegadas < llegadas.length &&
        llegadas[indiceLlegadas].horaLlegada <= tiempoActual
    ) {
        const llegada = llegadas[indiceLlegadas];

        recepcion.registrarLlegada(llegada);
        indiceLlegadas++;
    }

    // Si hay una atención en curso, esperar a que termine.
    if (turnoActual !== null) {
        if (tiempoFinalizacion > tiempoActual) {
            tiempoActual = tiempoFinalizacion;
            turnoActual = null;
        }
    }

    // Si el consultorio está libre, llamar al siguiente.
    if (turnoActual === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            const inicio = tiempoActual;
            const espera = inicio - siguiente.horaLlegada;

            resultados.push({
                mascota: siguiente.mascota,
                tipo: siguiente.tipo,
                llegada: siguiente.horaLlegada,
                inicio,
                espera
            });

            turnoActual = siguiente;
            tiempoFinalizacion = inicio + DURACION_ATENCION;
        } else if (indiceLlegadas < llegadas.length) {
            // No hay nadie esperando: avanzar hasta la próxima llegada.
            tiempoActual = llegadas[indiceLlegadas].horaLlegada;
        }
    }
}

// Reporte de atención.
console.log("==============================================");
console.log("       PATITAS - SIMULACIÓN DE RECEPCIÓN");
console.log("==============================================");

for (const resultado of resultados) {
    console.table({
        Mascota: `${resultado.mascota}`,
        Tipo: `${resultado.tipo}`,
        Llegada: `${formatearHora(resultado.llegada)}`,
        "Inicio de atención": `${formatearHora(resultado.inicio)}`,
        "Tiempo de espera": `${resultado.espera} minutos`
    });
}

function calcularPromedio(tipo) {
    const turnos = resultados.filter(
        resultado => resultado.tipo.toLowerCase() === tipo
    );

    if (turnos.length === 0) return 0;

    const totalEspera = turnos.reduce(
        (acumulado, resultado) => acumulado + resultado.espera,
        0
    );

    return totalEspera / turnos.length;
}

console.log("\n==============================================");
console.log("              PROMEDIOS");
console.log("==============================================");

console.table(
    { Urgencias: `${calcularPromedio("urgencia").toFixed(2)} minutos` }
);

console.table(
    { Generales: `${calcularPromedio("general").toFixed(2)} minutos` }
);




function formatearHora(minutos) {
    const total = 8 * 60 + minutos;

    const horas = Math.floor(total / 60);
    const minutosRestantes = total % 60;

    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`;
}



function crearAtencion(turno, horaInicio) {
    return {
        fecha: "Sábado",
        horaLlegada: formatearHora(turno.horaLlegada),
        horaAtencion: formatearHora(horaInicio),
        motivo: turno.motivo,
        tipo: turno.tipo,
        costo: 0
    };
}

function registrarAtencionTerminada(turno, inicio) {
    const atencion = crearAtencion(turno, inicio);

    // Simulación del error: Toby se registra en Max.
    if (turno.mascota === "Toby") {
        console.log("\n--- CORRECCIÓN DE ERROR ---");

        console.log(
            "Error detectado: la atención de Toby fue registrada en Max."
        );

        editor.agregar("Max", atencion);

        console.log(
            "Historial de Max antes de corregir:",
            registro.obtenerHistorial("Max").aArreglo()
        );

        // Deshacemos el registro equivocado.
        editor.deshacer();

        console.log(
            "Historial de Max después de deshacer:",
            registro.obtenerHistorial("Max").aArreglo()
        );

        // Registramos la atención en la mascota correcta.
        editor.agregar("Toby", atencion);

        console.log("Atención registrada correctamente en Toby.");
        console.log("----------------------------\n");

        return;
    }

    editor.agregar(turno.mascota, atencion);
}

// Simulación por eventos.
while (
    indiceLlegadas < llegadas.length ||
    recepcion.hayTurnosEsperando() ||
    turnoActual !== null
) {
    // Registrar las llegadas que ya ocurrieron.
    while (
        indiceLlegadas < llegadas.length &&
        llegadas[indiceLlegadas].horaLlegada <= tiempoActual
    ) {
        recepcion.registrarLlegada(llegadas[indiceLlegadas]);
        indiceLlegadas++;
    }

    // Finalizar atención en curso.
    if (
        turnoActual !== null &&
        tiempoFinalizacion <= tiempoActual
    ) {
        registrarAtencionTerminada(turnoActual, tiempoInicio);

        turnoActual = null;
        tiempoFinalizacion = null;
    }

    // Asignar el consultorio si está libre.
    if (turnoActual === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            const tiempoInicio = tiempoActual;
            const espera = tiempoInicio - siguiente.horaLlegada;

            resultados.push({
                mascota: siguiente.mascota,
                tipo: siguiente.tipo,
                llegada: siguiente.horaLlegada,
                inicio: tiempoInicio,
                fin: tiempoInicio + DURACION_ATENCION,
                espera
            });

            turnoActual = siguiente;
            tiempoFinalizacion = tiempoActual + DURACION_ATENCION;
            // Conservamos el inicio para registrar la atención al terminar.
            globalThis.tiempoInicio = tiempoInicio;
        } else if (indiceLlegadas < llegadas.length) {
            // Consultorio libre: avanzar a la próxima llegada.
            tiempoActual = llegadas[indiceLlegadas].horaLlegada;
        }
    }

    // Avanzar hasta que termine la atención actual.
    if (turnoActual !== null) {
        tiempoActual = tiempoFinalizacion;
    }
}

// =====================================
// REPORTE DE ATENCIONES
// =====================================

console.log("\n======================================");
console.log("       PATITAS MOTOR v0.2");
console.log("       REPORTE DE ATENCIÓN");
console.log("======================================");

for (const resultado of resultados) {
    console.log(`\nMascota: ${resultado.mascota}`);
    console.log(`Tipo: ${resultado.tipo}`);
    console.log(`Llegada: ${formatearHora(resultado.llegada)}`);
    console.log(`Inicio: ${formatearHora(resultado.inicio)}`);
    console.log(`Finalización: ${formatearHora(resultado.fin)}`);
    console.log(`Espera: ${resultado.espera} minutos`);
}

// =====================================
// PROMEDIOS
// =====================================

function calcularPromedio(tipo) {
    const turnos = resultados.filter(
        resultado => resultado.tipo.toLowerCase() === tipo
    );

    if (turnos.length === 0) return 0;

    const total = turnos.reduce(
        (acumulado, turno) => acumulado + turno.espera,
        0
    );

    return total / turnos.length;
}

console.log("\nPROMEDIOS DE ESPERA");
console.log(`Urgencias: ${calcularPromedio("urgencia").toFixed(2)} minutos`);
console.log(`Generales: ${calcularPromedio("general").toFixed(2)} minutos`);

// =====================================
// HISTORIALES CLÍNICOS
// =====================================

console.log("\n======================================");
console.log("       HISTORIALES CLÍNICOS");
console.log("======================================");

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);

    console.log(`\nMascota: ${mascota}`);
    console.log(`Atenciones: ${historial.obtenerTamanio()}`);

    historial.recorrer(atencion => {
        console.log(
            `${atencion.horaAtencion} - ${atencion.motivo} - ${atencion.tipo}`
        );
    });
}

// =====================================
// VALIDACIÓN DE SALA VACÍA
// =====================================

console.log("\nVALIDACIÓN DE SALA VACÍA:");

const siguiente = recepcion.llamarSiguiente();

if (siguiente === null) {
    console.log("Validación correcta: no hay turnos pendientes.");
}

ejecutarPrueba("functions", registrarAtencionTerminada)

module.exports = {registrarAtencionTerminada}