# Patitas Motor

Proyecto introductorio de estructuras de datos desarrollado en JavaScript. Su objetivo es comprender cómo funciona una lista enlazada mediante la creación y conexión manual de nodos.

## Objetivo

Representar el historial clínico de Lola, una gata de 4 años, mediante nodos que almacenan objetos con información de cada atención veterinaria.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   └── Nodo.js
├── pruebas/
│   └── nodos.js
├── bitacora.md
└── README.md
```

## Tecnologías

- Node.js
- JavaScript
- Git y GitHub

## Conceptos aplicados

- Clases y constructores.
- Propiedades y referencias entre objetos.
- CommonJS: `module.exports` y `require`.
- Nodos enlazados manualmente.
- Recorrido de estructuras mediante `while`.
- Acumulación de valores durante un recorrido.

## Ejecución

Desde la raíz del proyecto:

```bash
node pruebas/nodos.js
```

## Resultado esperado

El programa imprime las tres atenciones veterinarias en orden cronológico y calcula un costo total de **$275.000**.

## Aprendizaje

Cada nodo contiene un dato y una referencia al siguiente nodo. La variable `cabeza` conserva la referencia al primer elemento de la cadena, desde donde es posible recorrer todo el historial.

La pérdida de una referencia puede dejar nodos inaccesibles desde la cabeza, aunque los objetos todavía existan.