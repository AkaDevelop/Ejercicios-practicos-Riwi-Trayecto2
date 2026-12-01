
const Nodo = require("../estructuras/Nodo.js");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this._tamanio = 0;
    }

    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        // Si la cola está vacía, el nodo será frente y final.
        if (this.estaVacia()) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            // Conectamos el último nodo con el nuevo.
            this.final.siguiente = nuevoNodo;

            // Actualizamos la referencia final.
            this.final = nuevoNodo;
        }

        this._tamanio++;
    }

    desencolar() {
        // No hay elementos que retirar.
        if (this.estaVacia()) {
            return null;
        }

        // Guardamos el dato antes de retirar el nodo.
        const datoRetirado = this.frente.dato;

        // El segundo nodo pasa a ser el frente.
        this.frente = this.frente.siguiente;

        this._tamanio--;

        // Si ya no quedan nodos, ambas referencias deben ser null.
        if (this.frente === null) {
            this.final = null;
        }

        return datoRetirado;
    }

    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    estaVacia() {
        return this.frente === null;
    }

    tamanio() {
        return this._tamanio;
    }
}

module.exports = Cola;
