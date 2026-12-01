# Patitas Motor v1.0

Motor de recepción e historiales clínicos veterinarios desarrollado en JavaScript (Node.js). El proyecto aplica estructuras de datos lineales, recursión y modularización para resolver problemas de una clínica veterinaria: administrar historiales, ordenar turnos por prioridad, corregir registros y consultar un catálogo jerárquico de servicios.

## Funcionalidades

- Historial clínico independiente por mascota.
- Registro de atenciones en listas simplemente enlazadas.
- Recepción con dos colas FIFO: urgencias y consultas generales.
- Prioridad de urgencias, conservando el orden de llegada dentro de cada tipo.
- Simulación de una mañana con un consultorio y atenciones de 20 minutos.
- Cálculo de tiempos de espera y promedios por tipo de turno.
- Corrección de registros mediante deshacer/rehacer con pilas LIFO.
- Catálogo de servicios con categorías y subcategorías recursivas.
- Búsqueda de servicios, rutas jerárquicas, rangos de precios y paquetes con descuento.
- Pruebas automatizadas de estructuras y lógica de dominio.

## Requisitos

- Node.js 18 o superior (se recomienda una versión LTS reciente).
- No requiere dependencias externas. Utiliza módulos nativos de Node.js y CommonJS (`require` / `module.exports`).

## Instalación y ejecución

Clona el repositorio y entra en su carpeta:

```bash
git clone <URL_DEL_REPOSITORIO>
cd patitas-motor
```

Ejecuta la demostración integral:

```bash
node demo.js
```

Ejecuta las pruebas finales:

```bash
node pruebas/todo.js
```

La prueba final informa cada caso como `OK` o `FALLA` y devuelve un código de salida distinto de cero si alguna comprobación falla.

También se conservan pruebas específicas de los MiniRetos:

```bash
node pruebas/nodo.js
node pruebas/listas.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/busqueda-catalogo.js
node pruebas/desbordamiento-recursivo.js
```

La última prueba genera 100.000 nodos para observar el posible `RangeError: Maximum call stack size exceeded` de la versión recursiva. El límite depende de la versión y configuración del motor JavaScript.

## Demostración integral

`demo.js` presenta cinco secciones:

1. **Catálogo:** imprime la jerarquía y los precios de los nueve servicios originales.
2. **Recepción:** simula las llegadas de Toby, Max, Luna, Simón, Kira, Nala y Rocky. Una urgencia no interrumpe una atención en curso; se prioriza cuando el consultorio queda libre.
3. **Corrección:** simula un registro equivocado de Toby en Max, aplica `deshacer()`, demuestra `rehacer()` y finalmente deja el registro correcto.
4. **Historiales:** presenta los historiales iniciales de Lola, Toby y Mía junto con las atenciones de la mañana.
5. **Catálogo comercial:** busca el servicio Gata, presenta su ruta y calcula el paquete de Cirugías con 10% de descuento.

Resultados esperados de la simulación:

| Mascota | Tipo | Inicio | Espera |
|---|---|---:|---:|
| Toby | General | 08:00 | 0 min |
| Luna | Urgencia | 08:20 | 10 min |
| Kira | Urgencia | 08:40 | 15 min |
| Rocky | Urgencia | 09:00 | 0 min |
| Max | General | 09:20 | 75 min |
| Simón | General | 09:40 | 80 min |
| Nala | General | 10:00 | 80 min |

Promedio de espera: urgencias **8,33 minutos**; generales **58,75 minutos**. La simulación termina a las **10:20**.

## Arquitectura del proyecto

```text
patitas-motor/
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   ├── Simulacion.js
│   │   └── catalogo.js
│   ├── catalogo.js       # Compatibilidad con la ruta de los primeros retos
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── todo.js
│   ├── nodo.js
│   ├── listas.js
│   ├── cola.js
│   ├── editor.js
│   ├── busqueda-catalogo.js
│   └── desbordamiento-recursivo.js
├── demo.js
├── bitacora.md
└── README.md
```

### Estructuras de datos y su uso

- **Nodo:** almacena una atención o elemento y la referencia al siguiente nodo.
- **Lista enlazada:** conserva las atenciones de cada mascota. Mantiene referencias a cabeza y cola, además del tamaño.
- **Cola FIFO:** administra los turnos de cada grupo de recepción.
- **Pila LIFO:** conserva las acciones que se pueden deshacer o rehacer.
- **Map:** relaciona el identificador/nombre de cada mascota con su historial.
- **Árbol de objetos:** representa las categorías y subcategorías del catálogo; sus operaciones se recorren recursivamente.

## Complejidad algorítmica

Sea `n` el número de nodos o elementos recorridos, `h` la profundidad de una jerarquía y `k` la cantidad de resultados producidos. Las operaciones de `Map` se expresan en tiempo promedio/amortizado.

### Nodo y lista enlazada

| Estructura | Operación | Tiempo | Espacio auxiliar |
|---|---|---:|---:|
| Nodo | Crear nodo | O(1) | O(1) |
| Lista | `agregarAlInicio` | O(1) | O(1) |
| Lista | `agregarAlFinal` | O(1) | O(1) |
| Lista | `obtenerTamanio` / `estaVacia` | O(1) | O(1) |
| Lista | `recorrer` / `aArreglo` | O(n) | O(1) / O(n) |
| Lista | `buscar` | O(n) | O(1) |
| Lista | `insertarDespuesDe` | O(n) | O(1) |
| Lista | `eliminar` | O(n) | O(1) |
| Lista | `tamanioRecursivo` | O(n) | O(n) |
| Lista | `costoTotalRecursivo` | O(n) | O(n) |
| Lista | `buscarRecursivo` | O(n) | O(n) |
| Lista | `imprimirAlReves` | O(n) | O(n) |

`aArreglo()` requiere O(n) de espacio para el arreglo resultante. Las operaciones recursivas utilizan O(n) de pila de llamadas en el peor caso.

### Cola, pila y Map

| Estructura | Operación | Tiempo | Espacio auxiliar |
|---|---|---:|---:|
| Cola | `encolar` | O(1) | O(1) |
| Cola | `desencolar` | O(1) | O(1) |
| Cola | `verFrente`, `estaVacia`, `tamanio` | O(1) | O(1) |
| Pila | `apilar` | O(1) | O(1) |
| Pila | `desapilar` | O(1) | O(1) |
| Pila | `verTope`, `estaVacia`, `tamanio` | O(1) | O(1) |
| Map | `set`, `get`, `has` | O(1) promedio | O(1) promedio |

### Operaciones de dominio y catálogo

| Módulo | Operación | Tiempo | Espacio auxiliar |
|---|---|---:|---:|
| Registro | `registrarAtencion` | O(1) promedio | O(1) |
| Registro | `obtenerHistorial` | O(1) promedio | O(1) |
| Registro | `obtenerMascotas` | O(m) | O(m) |
| Registro | `obtenerUltimaVacunacion` | O(n) | O(1) |
| Recepción | `registrarLlegada`, `llamarSiguiente` | O(1) | O(1) |
| Editor | `agregar` | O(1) promedio | O(1) |
| Editor | `eliminar` | O(n) | O(1) |
| Editor | `deshacer` / `rehacer` | O(n) en peor caso | O(1) auxiliar |
| Catálogo | Contar, listar, buscar, sumar precios | O(n) | O(h) de pila |
| Catálogo | `profundidad` | O(n) | O(h) |
| Catálogo | `rutaDeServicio` | O(n) | O(h²) por copias de rutas y recursión |
| Catálogo | `serviciosEnRango` | O(n) | O(h + k) |

En la tabla, `m` representa la cantidad de mascotas, `n` la cantidad de elementos del historial/catálogo y `h` la profundidad máxima del árbol. `Editor.deshacer()` y `rehacer()` pueden requerir recorrer la lista para localizar una atención o su predecesora.

## Decisiones de diseño

- Se usa una lista enlazada para historiales porque permite agregar al final en O(1) mediante la referencia `cola`.
- Se usan dos colas para separar urgencias y consultas generales, manteniendo FIFO dentro de cada grupo.
- Se usa una pila para deshacer/rehacer porque la última acción realizada es la primera que debe revertirse.
- Se usa `Map` para localizar el historial de una mascota por su clave.
- El catálogo se representa como árbol porque las categorías pueden tener subcategorías de profundidad variable.
- Se mantienen iterativas como oficiales las operaciones cotidianas de tamaño, costo y búsqueda del historial; la recursión sobre listas se conserva como ejercicio y para imprimir en orden inverso, considerando su consumo O(n) de pila.

## Alcance y limitaciones

Patitas v1.0 es un motor académico ejecutado en memoria. No incorpora persistencia en base de datos, autenticación, interfaz gráfica, concurrencia ni una API HTTP. Las fechas de los ejemplos clínicos no incluyen año; el cálculo de última vacunación supone que pertenecen al mismo año.

## Bitácora

La evolución de los doce MiniRetos, con diagramas, trazas, pruebas y decisiones de diseño, está documentada en [`bitacora.md`](./bitacora.md).

## Versión

**Patitas Motor v1.0** — integración final de estructuras de datos, recepción, historiales, editor, catálogo, pruebas y documentación.