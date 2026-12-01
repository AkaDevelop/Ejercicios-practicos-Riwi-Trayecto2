# Patitas Motor

Motor de gestión de recepción e historiales clínicos veterinarios desarrollado en JavaScript como proyecto de aprendizaje de estructuras de datos y algoritmia.

## Versión 0.2

La versión 0.2 integra las estructuras desarrolladas durante los MiniRetos anteriores para simular una mañana de atención veterinaria con prioridades y administración de historiales clínicos.

### Funcionalidades

- Gestión de historiales clínicos independientes por mascota.
- Registro de atenciones mediante listas enlazadas.
- Recepción de pacientes mediante colas FIFO.
- Prioridad de atención para urgencias.
- Conservación del orden de llegada dentro de cada categoría.
- Simulación de eventos con tiempos expresados en minutos.
- Cálculo de tiempos de espera individuales y promedios por categoría.
- Deshacer y rehacer acciones mediante dos pilas LIFO.
- Corrección de registros equivocados.
- Validación de recepción vacía.

## Estructuras de datos

| Estructura | Aplicación |
|---|---|
| Nodo | Conectar elementos |
| Lista enlazada | Historial clínico de cada mascota |
| Cola | Gestionar turnos |
| Pila | Deshacer y rehacer |
| Map | Asociar mascotas con sus historiales |

## Arquitectura

```text
Patitas Motor
│
├── Recepcion
│   ├── Cola de urgencias
│   └── Cola de generales
│
├── Editor
│   ├── Pila de deshacer
│   ├── Pila de rehacer
│   └── RegistroClinico
│       └── Map de mascotas
│           └── Lista enlazada
│               └── Nodo
│
└── Simulación
    ├── Llegadas
    ├── Atención
    ├── Registro clínico
    └── Reportes
```

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   └── ListaEnlazada.js
│   ├── Cola.js
│   ├── Pila.js
│   ├── RegistroClinico.js
│   ├── Recepcion.js
│   ├── Editor.js
│   └── simulacion.js
├── pruebas/
│   ├── listas.js
│   ├── cola.js
│   ├── comparacion-cola.js
│   └── editor.js
├── bitacora.md
└── README.md
```

## Ejecución

Se requiere Node.js.

Desde la raíz del proyecto:

```bash
node src/simulacion.js
```

Pruebas individuales:

```bash
node pruebas/listas.js
node pruebas/cola.js
node pruebas/editor.js
```

Comparación de rendimiento de la cola:

```bash
node pruebas/comparacion-cola.js
```

## Simulación v0.2

La simulación representa una mañana con siete mascotas:

- Toby, Max, Simón y Nala: consultas generales.
- Luna, Kira y Rocky: urgencias.

Cada atención dura 20 minutos y existe un único consultorio.

El sistema registra las llegadas, respeta las prioridades, calcula los tiempos de espera y registra las atenciones terminadas en los historiales clínicos.

También simula un error de recepción: una atención se registra en una mascota equivocada, se corrige mediante `deshacer()` y se registra correctamente.

## Objetivo académico

El proyecto permite estudiar y aplicar:

- Listas enlazadas.
- Colas FIFO.
- Pilas LIFO.
- Mapas.
- Simulación por eventos.
- Complejidad algorítmica.
- Acciones reversibles.
- Modularización y reutilización de código.

## Estado

Versión 0.2: integración de estructuras y simulación completa de recepción veterinaria.