const ListaEnlazada = require("../estructuras/ListaEnlazada.js");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        // Si la mascota no tiene historial, creamos uno
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }

        // Recuperamos su lista
        const historial = this.historiales.get(mascota);

        // Agregamos la atención al final
        historial.agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) ?? null;
    }

    obtenerMascotas() {
        return Array.from(this.historiales.keys());
    }

    obtenerUltimaVacunacion(mascota) {
        const historial = this.obtenerHistorial(mascota);

        if (historial === null) {
            return null;
        }

        let fechaMasReciente = -Infinity;

        // Primer recorrido: encontrar la fecha más reciente
        historial.recorrer((atencion) => {
            if (atencion.motivo.toLowerCase().includes("vacunación")) {
                const fecha = this.convertirFecha(atencion.fecha);

                if (fecha > fechaMasReciente) {
                    fechaMasReciente = fecha;
                }
            }
        });

        if (fechaMasReciente === -Infinity) {
            return null;
        }

        // Segundo recorrido: recuperar la atención mediante buscar()
        return historial.buscar((atencion) => {
            return (
                atencion.motivo.toLowerCase().includes("vacunación") &&
                this.convertirFecha(atencion.fecha) === fechaMasReciente
            );
        });
    }

    convertirFecha(fecha) {
        const [dia, mes] = fecha.split("/").map(Number);

        // Se asume que todos los registros pertenecen al mismo año
        return mes * 100 + dia;
    }
}

module.exports = RegistroClinico;