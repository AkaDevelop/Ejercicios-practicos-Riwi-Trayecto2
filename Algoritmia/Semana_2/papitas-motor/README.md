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

# Patitas Motor

**Versión:** 0.1

Motor introductorio de gestión de historiales clínicos veterinarios desarrollado en JavaScript y Node.js.

El proyecto permite registrar atenciones de diferentes mascotas, almacenar sus historiales mediante listas enlazadas y generar reportes con información clínica y financiera.

## Objetivo

Construir una estructura de datos que permita administrar historiales clínicos independientes para cada mascota, facilitando la inserción, búsqueda, eliminación y recorrido de las atenciones veterinarias.

## Tecnologías

- JavaScript
- Node.js
- Git
- GitHub

## Estructura del proyecto

```text
patitas-motor/
│
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   └── ListaEnlazada.js
│   │
│   ├── RegistroClinico.js
│   └── reporte.js
│
├── pruebas/
│   └── listas.js
│
├── bitacora.md
└── README.md
```

## Estructuras y componentes

### Nodo

Representa una atención clínica mediante dos propiedades:

- `dato`: objeto con la información de la atención.
- `siguiente`: referencia al siguiente nodo.

### ListaEnlazada

Administra una colección de nodos mediante:

- `cabeza`
- `cola`
- `tamanio`

Operaciones implementadas:

- Agregar al inicio.
- Agregar al final.
- Buscar mediante una condición.
- Insertar después de un nodo.
- Eliminar mediante una condición.
- Recorrer mediante callbacks.
- Convertir los datos a un arreglo.

### RegistroClinico

Utiliza un `Map` para relacionar el nombre de cada mascota con su historial clínico.

Permite:

- Registrar nuevas atenciones.
- Crear historiales automáticamente.
- Consultar historiales.
- Identificar la última vacunación registrada.

### Reportes

El reporte presenta:

- Historial clínico por mascota.
- Número de atenciones.
- Costo total.
- Última vacunación registrada.

## Ejecución

Requisitos: Node.js instalado.

Desde la raíz del proyecto:

```bash
node src/reporte.js
```

Para ejecutar las pruebas de la lista enlazada:

```bash
node pruebas/listas.js
```

## Datos iniciales

El sistema incluye historiales digitalizados de:

- Lola (gata).
- Toby (perro).
- Mía (gata).

Se registran ocho atenciones clínicas en total.

## Resultados esperados

| Mascota | Atenciones | Costo |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

## Aprendizajes

- Clases y composición.
- Referencias entre objetos.
- Listas simplemente enlazadas.
- Inserción, búsqueda y eliminación.
- Callbacks.
- Map.
- Recorridos de estructuras de datos.
- Análisis de complejidad algorítmica.

## Versión

**v0.1 — Primera integración del motor clínico.**