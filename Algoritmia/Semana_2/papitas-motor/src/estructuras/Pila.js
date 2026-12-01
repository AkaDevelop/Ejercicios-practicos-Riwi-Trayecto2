
const Nodo = require("../estructuras/Nodo.js");

class Pila {
    constructor() {
        this.tope = null;
        this._tamanio = 0;
    }

    apilar(dato) {
        const nuevoNodo = new Nodo(dato);

        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;

        this._tamanio++;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const datoRetirado = this.tope.dato;

        this.tope = this.tope.siguiente;
        this._tamanio--;

        return datoRetirado;
    }

    verTope() {
        if (this.estaVacia()) {
            return null;
        }

        return this.tope.dato;
    }

    estaVacia() {
        return this.tope === null;
    }

    tamanio() {
        return this._tamanio;
    }
}

module.exports = Pila;
