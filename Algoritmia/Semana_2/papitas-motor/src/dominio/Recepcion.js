
const Cola = require("../estructuras/Cola.js");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo.toLowerCase() === "urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo.toLowerCase() === "general") {
            this.generales.encolar(turno);
        } else {
            throw new Error(`Tipo de turno inválido: ${turno.tipo}`);
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        return null;
    }

    hayTurnosEsperando() {
        return (
            !this.urgencias.estaVacia() ||
            !this.generales.estaVacia()
        );
    }


    llamarSiguiente() {
        if (!this.hayTurnosEsperando()) {
            console.log("No hay mascotas esperando en recepción.");
            return null;
        }

        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        return this.generales.desencolar();
    }

}

module.exports = Recepcion;
