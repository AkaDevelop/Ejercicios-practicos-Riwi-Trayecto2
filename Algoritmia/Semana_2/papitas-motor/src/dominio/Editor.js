
const Pila = require("../estructuras/Pila.js");

class Editor {
    constructor(registroClinico) {
        this.registroClinico = registroClinico;

        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    // =====================================
    // AGREGAR
    // =====================================

    agregar(mascota, atencion) {
        // Una acción nueva invalida el historial de rehacer.
        this.pilaRehacer = new Pila();

        this.registroClinico.registrarAtencion(mascota, atencion);

        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota,
            atencion
        });

        return true;
    }

    // =====================================
    // ELIMINAR
    // =====================================

    eliminar(mascota, condicion) {
        const historial = this.registroClinico.obtenerHistorial(mascota);

        if (historial === null) {
            return null;
        }

        // Buscamos la atención y recordamos su anterior.
        let anterior = null;
        let actual = historial.cabeza;
        let encontrado = null;
        let nodoAnterior = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                encontrado = actual.dato;
                nodoAnterior = anterior;
                break;
            }

            anterior = actual.dato;
            actual = actual.siguiente;
        }

        if (encontrado === null) {
            return null;
        }

        // Eliminamos exactamente la atención encontrada.
        const eliminado = historial.eliminar(
            atencion => atencion === encontrado
        );

        if (eliminado === null) {
            return null;
        }

        // Una acción nueva invalida la posibilidad de rehacer.
        this.pilaRehacer = new Pila();

        this.pilaDeshacer.apilar({
            tipo: "eliminar",
            mascota,
            atencion: eliminado,
            anterior: nodoAnterior
        });

        return eliminado;
    }

    // =====================================
    // DESHACER
    // =====================================

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === "agregar") {
            // Invertir un agregado significa eliminarlo.
            const historial = this.registroClinico.obtenerHistorial(
                accion.mascota
            );

            if (historial !== null) {
                historial.eliminar(
                    atencion => atencion === accion.atencion
                );
            }
        }

        if (accion.tipo === "eliminar") {
            // Invertir una eliminación significa restaurarla.
            const historial = this.registroClinico.obtenerHistorial(
                accion.mascota
            );

            if (accion.anterior === null) {
                historial.agregarAlInicio(accion.atencion);
            } else {
                historial.insertarDespuesDe(
                    atencion => atencion === accion.anterior,
                    accion.atencion
                );
            }
        }

        // La acción pasa a la pila de rehacer.
        this.pilaRehacer.apilar(accion);

        return true;
    }

    // =====================================
    // REHACER
    // =====================================

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === "agregar") {
            // Volver a aplicar el agregado.
            this.registroClinico.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        }

        if (accion.tipo === "eliminar") {
            // Volver a aplicar la eliminación.
            const historial = this.registroClinico.obtenerHistorial(
                accion.mascota
            );

            if (historial !== null) {
                // Actualizamos el anterior por si la estructura cambió.
                let anterior = null;
                let actual = historial.cabeza;

                while (actual !== null) {
                    if (actual.dato === accion.atencion) {
                        accion.anterior = anterior;
                        break;
                    }

                    anterior = actual.dato;
                    actual = actual.siguiente;
                }

                historial.eliminar(
                    atencion => atencion === accion.atencion
                );
            }
        }

        // La acción vuelve a la pila de deshacer.
        this.pilaDeshacer.apilar(accion);

        return true;
    }
}

module.exports = Editor;
