
const Recepcion = require("./dominio/Recepcion.js");

const recepcion = new Recepcion();

const DURACION_ATENCION = 20;

const llegadas = [
    { mascota: "Toby", horaLlegada: 0, tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", horaLlegada: 5, tipo: "General", motivo: "Revisión de piel" },
    { mascota: "Luna", horaLlegada: 10, tipo: "Urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", horaLlegada: 20, tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", horaLlegada: 25, tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", horaLlegada: 40, tipo: "General", motivo: "Desparasitación" },
    { mascota: "Rocky", horaLlegada: 60, tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

function formatearHora(minutos) {
    const horaBase = 8 * 60;
    const total = horaBase + minutos;

    const horas = Math.floor(total / 60);
    const minutosRestantes = total % 60;

    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`;
}

const resultados = [];

let indiceLlegadas = 0;
let tiempoActual = 0;
let turnoActual = null;
let tiempoFinalizacion = null;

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
