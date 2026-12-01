const Nodo = require("../estructuras/Nodo.js");

class ListaEnlazada {
    constructor() {


        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;

    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);


        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {


            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;




        }

        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);



        nuevoNodo.siguiente = this.cabeza;

        this.cabeza = nuevoNodo;


        if (this.cola === null) {
            this.cola = nuevoNodo;
        }

        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const resultado = [];

        this.recorrer((dato) => {
            resultado.push(dato);
        });

        return resultado;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }

            actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);

                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;

                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamanio++;

                return true;
            }

            actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {

            if (condicion(actual.dato)) {

                // Caso 1: eliminar la cabeza
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    // Caso 2: eliminar un nodo intermedio o la cola
                    anterior.siguiente = actual.siguiente;
                }

                // Si eliminamos la cola, actualizamos la referencia
                if (actual === this.cola) {
                    this.cola = anterior;
                }

                this.tamanio--;

                // Si la lista quedó vacía, ambas referencias deben ser null
                if (this.tamanio === 0) {
                    this.cabeza = null;
                    this.cola = null;
                }

                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }

    tamanioRecursivo() {
        function contar(nodo) {
            // Caso base
            if (nodo === null) {
                return 0;
            }

            // Caso recursivo
            return 1 + contar(nodo.siguiente);
        }

        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            // Caso base
            if (nodo === null) {
                return 0;
            }

            // Caso recursivo
            return nodo.dato.costo + sumar(nodo.siguiente);
        }

        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscar(nodo) {
            // Caso base: no quedan nodos
            if (nodo === null) {
                return null;
            }

            // ¿El nodo actual cumple la condición?
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }

            // Continuar con el siguiente nodo
            return buscar(nodo.siguiente);
        }

        return buscar(this.cabeza);
    }
    imprimirAlReves() {
        function imprimir(nodo) {
            // Caso base
            if (nodo === null) {
                return;
            }

            // Primero llegar hasta el último nodo
            imprimir(nodo.siguiente);

            // Después imprimir al regresar
            console.log(nodo.dato);
        }

        imprimir(this.cabeza);
    }
}

module.exports = ListaEnlazada;