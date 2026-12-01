# Bitácora — Patitas Motor

## 1. Objetivo

Construir una representación básica de una lista enlazada utilizando nodos creados manualmente en JavaScript.

## 2. Implementación del nodo

Se creó la clase `Nodo`, que contiene dos propiedades:

- `dato`: almacena un objeto con la información de una atención veterinaria.
- `siguiente`: almacena la referencia al próximo nodo o `null` cuando no existe otro elemento.

## 3. Historial clínico de Lola

Se crearon tres nodos:

| Fecha | Motivo          | Veterinario |    Costo |
| ----- | --------------- | ----------- | -------: |
| 02/02 | Vacunación      | Dra. Ríos   |  $85.000 |
| 15/03 | Control de peso | Dr. Gómez   |  $40.000 |
| 20/05 | Limpieza dental | Dra. Ríos   | $150.000 |

Costo total: **$275.000**.

## 4. Diagrama de la lista enlazada

```text
cabeza
  |
  v
[Nodo 1] ---> [Nodo 2] ---> [Nodo 3] ---> null
 Vacunación    Control       Limpieza
               de peso       dental
```

Cada flecha representa la referencia almacenada en la propiedad `siguiente`.

## 5. Recorrido

Se utilizó un ciclo `while` con una variable llamada `actual`.

El recorrido comienza en `cabeza`, consulta los datos del nodo y avanza mediante `actual.siguiente`.

La condición `actual !== null` permite detener el recorrido cuando se alcanza el final de la cadena.

## 6. Experimento: pérdida de un enlace

Se ejecutó:

```javascript
nodo1.siguiente = null;
```

La estructura pasó de:

```text
nodo1 ---> nodo2 ---> nodo3 ---> null
```

A:

```text
nodo1 ---> null

nodo2 ---> nodo3 ---> null
```

El recorrido desde `cabeza` solamente imprime la primera atención.

Esto sucede porque la cabeza ya no tiene una referencia que permita llegar al segundo nodo. Los nodos restantes siguen existiendo, pero quedan desconectados de la cadena principal.

## 7. Conclusiones

- Un nodo es la unidad básica de una lista enlazada.
- Los objetos pueden almacenar referencias a otros objetos.
- Una lista enlazada no necesita índices para recorrer sus elementos.
- La cabeza permite acceder al primer nodo y desde allí recorrer la estructura.
- Perder una referencia puede interrumpir el acceso a todos los nodos posteriores.

## 8. Complejidad

Sea `n` la cantidad de nodos:

| Operación               | Complejidad |
| ----------------------- | ----------- |
| Crear un nodo           | O(1)        |
| Enlazar dos nodos       | O(1)        |
| Recorrer el historial   | O(n)        |
| Calcular el costo total | O(n)        |

El recorrido utiliza O(1) de espacio auxiliar, porque solamente necesita una referencia temporal y un acumulador.

# Bitácora — Lista enlazada con cabeza y cola

## 1. Objetivo

Implementar una lista simplemente enlazada que administre sus propios nodos mediante referencias a la cabeza y a la cola.

## 2. Estado inicial

```text
cabeza → null
cola   → null

tamanio = 0
```

## 3. Diagramas previos a la implementación

### Caso 1: agregar al final de una lista vacía

```text
ANTES:
cabeza → null
cola   → null

DESPUÉS:
cabeza ──┐
         v
       [A] → null
         ^
cola ────┘
```

Ambas referencias apuntan al primer nodo.

### Caso 2: agregar al final de una lista con un nodo

```text
ANTES:
cabeza, cola
     |
     v
    [A] → null

DESPUÉS:
cabeza       cola
   |           |
   v           v
  [A] ──────> [B] → null
```

El antiguo último nodo apunta al nuevo y la cola se actualiza.

### Caso 3: agregar al final de una lista con varios nodos

```text
ANTES:
cabeza                 cola
   |                     |
   v                     v
  [A] → [B] → [C] → null

DESPUÉS:
cabeza                         cola
   |                             |
   v                             v
  [A] → [B] → [C] → [D] → null
```

Se conecta el nuevo nodo desde la antigua cola y se actualiza la cola.

### Caso 4: agregar al inicio de una lista vacía

```text
ANTES:
cabeza → null
cola   → null

DESPUÉS:
cabeza ──┐
         v
       [A] → null
         ^
cola ────┘
```

El nuevo nodo se convierte tanto en cabeza como en cola.

### Caso 5: agregar al inicio de una lista con un nodo

```text
ANTES:
cabeza, cola
     |
     v
    [A] → null

DESPUÉS:
cabeza       cola
   |           |
   v           v
  [B] → [A] → null
```

El nuevo nodo apunta al anterior primero y la cabeza se actualiza.

### Caso 6: agregar al inicio de una lista con varios nodos

```text
ANTES:
cabeza                 cola
   |                     |
   v                     v
  [A] → [B] → [C] → null

DESPUÉS:
cabeza                         cola
   |                             |
   v                             v
  [D] → [A] → [B] → [C] → null
```

La cabeza cambia, mientras que la cola conserva su referencia al último nodo.

## 4. Implementación

Se desarrolló la clase `ListaEnlazada` con las propiedades:

- `cabeza`: referencia al primer nodo.
- `cola`: referencia al último nodo.
- `tamanio`: cantidad de elementos.

Se implementaron las inserciones al inicio y al final, el recorrido mediante callbacks, la conversión a arreglo y los métodos de consulta.

## 5. Pruebas

Se verificaron seis escenarios:

1. Inserción al final en lista vacía.
2. Inserción al final con un nodo.
3. Inserción al final con varios nodos.
4. Inserción al inicio en lista vacía.
5. Inserción al inicio con un nodo.
6. Inserción al inicio con varios nodos.

También se verificó el recorrido mediante callback.

Las pruebas comprueban la cabeza, la cola, el tamaño y el orden de los datos.

## 6. Complejidad algorítmica

| Método          | Complejidad temporal | Complejidad espacial auxiliar |
| --------------- | -------------------- | ----------------------------- |
| agregarAlFinal  | O(1)                 | O(1)                          |
| agregarAlInicio | O(1)                 | O(1)                          |
| recorrer        | O(n)                 | O(1)                          |
| aArreglo        | O(n)                 | O(n)                          |
| estaVacia       | O(1)                 | O(1)                          |
| obtenerTamanio  | O(1)                 | O(1)                          |

Las inserciones son O(1) porque se utilizan referencias directas a la cabeza y a la cola, sin recorrer la estructura.

## 7. Conclusiones

- La cabeza y la cola permiten administrar eficientemente los extremos de la lista.
- Insertar al inicio y al final no requiere recorrer los nodos.
- El callback permite reutilizar el recorrido para diferentes operaciones.
- El tamaño debe actualizarse después de cada inserción.
- La conversión a arreglo facilita las pruebas, pero la estructura principal continúa siendo una lista enlazada.

# Reto — Búsqueda, inserción y eliminación en listas enlazadas

## 1. Objetivo

Ampliar la lista simplemente enlazada para permitir buscar, insertar después de un nodo determinado y eliminar elementos sin perder la conexión entre los nodos restantes.

## 2. Diagramas de eliminación

### Eliminar la cabeza

Antes:

```text
cabeza       cola
   |           |
   v           v
  [A] → [B] → [C] → null
```

Después:

```text
cabeza   cola
   |       |
   v       v
  [B] → [C] → null
```

Se actualiza `cabeza` para que apunte al siguiente nodo.

### Eliminar un nodo intermedio

Antes:

```text
cabeza           cola
   |               |
   v               v
  [A] → [B] → [C] → null
```

Después:

```text
cabeza       cola
   |           |
   v           v
  [A] ─────→ [C] → null
```

Se modifica la referencia del nodo anterior para que apunte al siguiente del nodo eliminado.

### Eliminar la cola

Antes:

```text
cabeza                 cola
   |                     |
   v                     v
  [A] → [B] → [C] → [D] → null
```

Después:

```text
cabeza       cola
   |           |
   v           v
  [A] → [B] → [C] → null
```

Se actualiza el enlace del nodo anterior a `null` y la cola pasa a apuntar a ese nodo.

## 3. Métodos implementados

### buscar(condicion)

Recorre la lista hasta encontrar el primer dato que cumpla la condición. Devuelve el dato encontrado o `null`.

### insertarDespuesDe(condicion, dato)

Busca el primer nodo que cumpla la condición y conecta un nuevo nodo después de él. Si se inserta después de la cola, actualiza la referencia `cola`.

Devuelve `true` cuando inserta y `false` cuando no encuentra el nodo.

### eliminar(condicion)

Utiliza las referencias `anterior` y `actual` para localizar el nodo y reconectar la lista.

Devuelve el dato eliminado o `null` cuando no encuentra coincidencias.

## 4. Casos borde verificados

1. Eliminar en una lista vacía.
2. Eliminar el único nodo.
3. Eliminar la cabeza.
4. Eliminar la cola.
5. Intentar eliminar un dato inexistente.
6. Insertar después de la cola.

También se verificaron la búsqueda y la inserción intermedia.

Después de las operaciones se comprobaron las referencias de cabeza y cola, el tamaño y el orden de los datos.

## 5. Complejidad algorítmica

Sea `n` la cantidad de nodos.

| Método            | Tiempo | Espacio auxiliar |
| ----------------- | ------ | ---------------- |
| buscar            | O(n)   | O(1)             |
| insertarDespuesDe | O(n)   | O(1)             |
| eliminar          | O(n)   | O(1)             |

Las operaciones necesitan recorrer la lista para encontrar el nodo que cumple la condición.

La modificación de referencias una vez encontrado el nodo es O(1).

## 6. ¿Por qué eliminar la cola requiere recorrer?

Aunque la lista conserva una referencia directa a la cola, esta referencia no permite conocer el nodo anterior.

Como cada nodo solamente tiene una referencia `siguiente`, no es posible desplazarse hacia atrás.

Por eso se recorre desde la cabeza utilizando `anterior` y `actual`. Al encontrar la cola, el nodo anterior se convierte en la nueva cola y su referencia `siguiente` pasa a ser `null`.

## 7. Conclusiones

- Las referencias deben actualizarse cuidadosamente para conservar la integridad de la lista.
- Eliminar la cabeza requiere actualizar `cabeza`.
- Eliminar la cola requiere actualizar `cola` y el enlace del nodo anterior.
- Una lista vacía debe conservar cabeza y cola en `null`.
- El tamaño debe disminuir únicamente cuando se elimina un nodo.
- Los callbacks permiten definir condiciones reutilizables sin acoplar la lista a un tipo de dato específico.
  # Patitas Motor v0.1 — Integración de historiales clínicos

## 1. Objetivo

Integrar los historiales clínicos de varias mascotas mediante una estructura de registro que administra una lista enlazada independiente para cada paciente.

## 2. Arquitectura

El proyecto utiliza composición de clases:

- `Nodo`: almacena los datos de una atención y la referencia al siguiente nodo.
- `ListaEnlazada`: administra la cabeza, cola y tamaño de cada historial.
- `RegistroClinico`: mantiene un Map que relaciona cada mascota con su historial.
- `reporte.js`: carga los datos y genera los reportes clínicos.

Representación:

```text
RegistroClinico
      |
      v
     Map
      |
      ├── Lola (gata) ──> ListaEnlazada
      |                       |
      |                       v
      |                 [Atención 1]
      |                       |
      |                       v
      |                 [Atención 2]
      |                       |
      |                       v
      |                 [Atención 3] → null
      |
      ├── Toby (perro) ──> ListaEnlazada
      |                       |
      |                       v
      |                 [Atención 1] → ...
      |
      └── Mía (gata) ──> ListaEnlazada
                              |
                              v
                        [Atención 1] → ...
```

## 3. Datos digitalizados

| Mascota      | Atenciones | Costo total | Última vacunación |
| ------------ | ---------: | ----------: | ----------------- |
| Lola (gata)  |          3 |    $275.000 | 02/02             |
| Toby (perro) |          3 |    $265.000 | 05/04             |
| Mía (gata)   |          2 |    $280.000 | Sin registro      |

Total de pacientes: 3.

Total de atenciones: 8.

Costo acumulado: $820.000.

## 4. Búsqueda de la última vacunación

El método `buscar()` devuelve la primera coincidencia encontrada desde la cabeza.

Como los historiales están almacenados cronológicamente desde la fecha más antigua hasta la más reciente, no basta con utilizar una búsqueda convencional para encontrar la última vacunación.

Se realiza un primer recorrido para identificar la fecha más reciente y luego se utiliza `buscar()` para recuperar la atención correspondiente.

Este procedimiento tiene complejidad O(n) temporal y O(1) espacio auxiliar.

## 5. Comparación entre lista enlazada y arreglo

| Operación                   | Lista enlazada | Arreglo         |
| --------------------------- | -------------- | --------------- |
| Agregar al final            | O(1)           | O(1) amortizado |
| Agregar al inicio           | O(1)           | O(n)            |
| Acceder a posición k        | O(n)           | O(1)            |
| Buscar un dato              | O(n)           | O(n)            |
| Eliminar el primer elemento | O(1)           | O(n)            |

### Análisis

La lista enlazada permite insertar y eliminar elementos al inicio sin desplazar los elementos restantes.

La referencia a la cola permite agregar elementos al final en tiempo constante.

En cambio, los arreglos permiten acceder directamente a un elemento mediante su índice, mientras que una lista enlazada necesita recorrer sus nodos.

Las dos estructuras tienen ventajas dependiendo de las operaciones que necesite el sistema.

## 6. Conclusiones

- La composición permite construir funcionalidades más complejas utilizando estructuras reutilizables.
- El Map permite relacionar cada mascota con su historial clínico.
- Cada mascota mantiene una lista enlazada independiente.
- El recorrido permite generar reportes sin depender de índices.
- La comparación entre estructuras ayuda a elegir la representación adecuada según las operaciones requeridas.

## 7. Versión

**Patitas Motor v0.1**

Primera versión integrada del motor de historiales clínicos.

## MiniReto: Implementación de una cola FIFO

### 1. Objetivo

Implementar una estructura de datos tipo cola utilizando nodos enlazados, respetando el principio FIFO (*First In, First Out*), donde el primer elemento que ingresa es el primero que sale.

La implementación utiliza dos referencias:

- `frente`: identifica el primer elemento pendiente de atención.
- `final`: identifica el último elemento que ingresó.

### 2. Representación de la estructura

Después de encolar a Lola, Toby y Mía:

```text
frente                         final
   |                              |
   v                              v
[Lola] ---> [Toby] ---> [Mía] ---> null
```

Después de desencolar una vez:

```text
frente             final
   |                  |
   v                  v
[Toby] ---> [Mía] ---> null
```

Lola sale de la cola y Toby pasa a ser el nuevo frente. No es necesario desplazar los demás elementos porque los nodos están conectados mediante referencias.

### 3. Implementación

Se creó la clase `Cola` en `src/estructuras/Cola.js`, reutilizando la clase `Nodo`.

Métodos implementados:

- `encolar(dato)`: agrega un nuevo nodo al final.
- `desencolar()`: retira y devuelve el dato ubicado al frente.
- `verFrente()`: consulta el primer elemento sin retirarlo.
- `estaVacia()`: comprueba si la cola está vacía.
- `tamanio()`: devuelve la cantidad de elementos.

Se agregó un contador interno para consultar el tamaño en tiempo constante.

También se contemplaron dos situaciones especiales:

1. Desencolar una cola vacía devuelve `null`.
2. Cuando se retira el último elemento, tanto `frente` como `final` se establecen en `null`.

### 4. Pruebas

Se realizaron pruebas con cinco turnos veterinarios:

| Orden | Mascota | Hora de llegada |
|---:|---|---|
| 1 | Lola | 08:00 |
| 2 | Toby | 08:05 |
| 3 | Mía | 08:10 |
| 4 | Rocky | 08:15 |
| 5 | Luna | 08:20 |

Se verificó que los turnos salieran en el mismo orden en que ingresaron.

También se comprobó:

- Encolar cinco elementos.
- Consultar el frente sin retirarlo.
- Consultar el tamaño.
- Desencolar todos los elementos.
- Desencolar una cola vacía.
- Comprobar que las referencias `frente` y `final` sean `null` al quedar vacía.

### 5. Comparación de rendimiento

Se realizó una comparación entre la cola enlazada y un arreglo de JavaScript utilizando `push()` y `shift()`.

Se utilizaron 100.000 turnos y `console.time()` para medir por separado las operaciones de encolado y desencolado.

| Operación | Cola enlazada | Arreglo |
|---|---:|---:|
| Encolar 100.000 turnos | [12.942ms] | [4.006ms] |
| Desencolar 100.000 turnos | [2.001ms] | [958.529ms] |

Los tiempos pueden variar según el hardware y las condiciones de ejecución.

### 6. Análisis de complejidad

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado |
| Desencolar | O(1) | O(n) |
| Consultar frente | O(1) | O(1) |
| Comprobar si está vacía | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |

La principal diferencia se encuentra en la extracción de elementos.

En un arreglo, `shift()` necesita reorganizar los índices de los elementos restantes después de retirar el primero. Por esta razón, su complejidad es O(n).

En la cola enlazada, desencolar consiste en actualizar la referencia `frente` para que apunte al siguiente nodo. Esta operación no necesita recorrer ni desplazar los demás elementos, por lo que tiene complejidad O(1).

### 7. Conclusión

La implementación de una cola enlazada permite gestionar turnos respetando el orden de llegada y realizar operaciones de encolado y desencolado en tiempo constante.

Este ejercicio demuestra cómo las referencias entre nodos permiten evitar operaciones costosas de reorganización de arreglos, especialmente cuando se manejan grandes cantidades de elementos.

## MiniReto: Sistema de recepción con prioridad

### 1. Objetivo

Implementar un sistema de recepción veterinaria con dos colas FIFO independientes:

- Urgencias: prioridad alta.
- Consultas generales: prioridad normal.

La política establece que las urgencias siempre se atienden antes que las consultas generales que estén esperando. Dentro de cada categoría se conserva el orden de llegada.

Cada atención dura 20 minutos y existe un único consultorio.

### 2. Cálculo manual

Se convirtió cada hora de llegada a minutos desde las 8:00 para facilitar la simulación.

| Mascota | Llegada | Tipo | Inicio de atención | Espera |
|---|---:|---|---:|---:|
| Toby | 08:00 | General | 08:00 | 0 |
| Max | 08:05 | General | 09:20 | 75 |
| Luna | 08:10 | Urgencia | 08:20 | 10 |
| Simón | 08:20 | General | 09:40 | 80 |
| Kira | 08:25 | Urgencia | 08:40 | 15 |
| Nala | 08:40 | General | 10:00 | 80 |
| Rocky | 09:00 | Urgencia | 09:00 | 0 |

### 3. Traza de eventos

| Hora | Evento | Decisión |
|---|---|---|
| 08:00 | Llega Toby | Comienza Toby |
| 08:05 | Llega Max | Espera en generales |
| 08:10 | Llega Luna | Espera en urgencias |
| 08:20 | Termina Toby | Se atiende Luna |
| 08:20 | Llega Simón | Espera en generales |
| 08:25 | Llega Kira | Espera en urgencias |
| 08:40 | Termina Luna | Se atiende Kira |
| 08:40 | Llega Nala | Espera en generales |
| 09:00 | Termina Kira | Se atiende Rocky |
| 09:00 | Llega Rocky | Se registra antes de seleccionar al siguiente |
| 09:20 | Termina Rocky | Se atiende Max |
| 09:40 | Termina Max | Se atiende Simón |
| 10:00 | Termina Simón | Se atiende Nala |
| 10:20 | Termina Nala | Consultorio libre |

### 4. Resultados de espera

**Urgencias**

- Luna: 10 minutos.
- Kira: 15 minutos.
- Rocky: 0 minutos.

Promedio:

(10 + 15 + 0) / 3 = 8,33 minutos.

**Consultas generales**

- Toby: 0 minutos.
- Max: 75 minutos.
- Simón: 80 minutos.
- Nala: 80 minutos.

Promedio:

(0 + 75 + 80 + 80) / 4 = 58,75 minutos.

### 5. Comparación entre cálculo manual y programa

El cálculo manual y la simulación deben producir el mismo orden de atención y los mismos tiempos de espera.

| Indicador | Cálculo manual | Programa |
|---|---|---|
| Orden de atención | Toby, Luna, Kira, Rocky, Max, Simón, Nala | Verificar ejecución |
| Promedio de urgencias | 8,33 min | Verificar ejecución |
| Promedio de generales | 58,75 min | Verificar ejecución |
| Fin de la última atención | 10:20 | Verificar ejecución |

No se documenta una discrepancia hasta comprobar la ejecución real del programa.

### 6. Conclusión

La separación en dos colas permite implementar prioridades sin perder el comportamiento FIFO dentro de cada categoría.

La simulación por eventos permite modelar la llegada de pacientes y la disponibilidad del consultorio. También evita atender a una mascota antes de su llegada y garantiza que una urgencia que esté esperando tenga prioridad al liberarse el consultorio.

## MiniReto: Pila y sistema de deshacer/rehacer

### 1. Objetivo

Implementar una estructura de datos tipo pila y utilizar dos instancias para construir un sistema de deshacer y rehacer acciones sobre los historiales clínicos.

Se utilizó el principio LIFO (*Last In, First Out*): la última acción registrada es la primera que se puede deshacer.

### 2. Implementación de Pila

Se implementó `src/estructuras/Pila.js` utilizando nodos enlazados y una referencia llamada `tope`.

Se tomó esta decisión porque permite realizar todas las operaciones solicitadas en tiempo constante:

| Método | Complejidad |
|---|---|
| apilar() | O(1) |
| desapilar() | O(1) |
| verTope() | O(1) |
| estaVacia() | O(1) |
| tamanio() | O(1) |

La inserción y extracción se realizan modificando referencias entre nodos, sin recorrer la estructura.

### 3. Diseño del editor

Se creó `src/Editor.js`, que recibe una instancia de `RegistroClinico` y administra dos pilas:

- `pilaDeshacer`: conserva las acciones realizadas.
- `pilaRehacer`: conserva las acciones que fueron deshechas.

Las acciones se representan mediante objetos que contienen su tipo, la mascota, la atención y, cuando corresponde, la referencia a la atención anterior.

Se implementaron dos tipos de acciones:

**Agregar:** para deshacerla se elimina la atención correspondiente.

**Eliminar:** para deshacerla se restaura la atención en su posición original. Se conserva el dato anterior para no alterar el orden del historial.

### 4. Regla de nuevas acciones

Cada vez que se ejecuta una acción nueva mediante `agregar()` o `eliminar()`, se vacía la pila de rehacer.

Esto evita que se vuelvan a aplicar acciones que pertenecían a una secuencia anterior del historial.

### 5. Traza de ejecución

Se utilizó un historial de prueba con tres atenciones identificadas como A, B y C.

| Paso | Acción | Historial | Pila deshacer (tope primero) | Pila rehacer (tope primero) |
|---:|---|---|---|---|
| 1 | Agregar A | A | Agregar A | Vacía |
| 2 | Agregar B | A, B | Agregar B, Agregar A | Vacía |
| 3 | Eliminar A | B | Eliminar A, Agregar B, Agregar A | Vacía |
| 4 | Deshacer | A, B | Agregar B, Agregar A | Eliminar A |
| 5 | Deshacer | A | Agregar A | Agregar B, Eliminar A |
| 6 | Rehacer | A, B | Agregar B, Agregar A | Eliminar A |
| 7 | Agregar C | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |
| 8 | Rehacer | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |

### 6. Verificaciones

Se verificó que:

- Deshacer una eliminación restaura la atención en su posición original.
- Deshacer un agregado retira la atención correspondiente.
- Rehacer vuelve a aplicar la acción deshecha.
- Una acción nueva vacía la pila de rehacer.
- Rehacer con la pila vacía devuelve `false` y no modifica el historial.
- Deshacer con la pila vacía tampoco produce errores.

### 7. Complejidad

Las operaciones básicas de `Pila` son O(1).

En el editor, la complejidad depende de la operación de la lista enlazada que se necesita para encontrar o retirar una atención:

- Agregar: O(1), suponiendo que `RegistroClinico` utiliza `agregarAlFinal()`.
- Eliminar: O(n), porque es necesario encontrar la atención y su posición.
- Deshacer un agregado: O(n), porque se busca la atención que debe retirarse.
- Deshacer una eliminación: O(1) para restaurar en la cabeza o O(n) si se necesita localizar el nodo anterior.
- Rehacer un agregado: O(1).
- Rehacer una eliminación: O(n), porque se localiza la atención.

La gestión de las pilas no requiere recorrerlas. El coste de las operaciones del editor proviene principalmente de las búsquedas y modificaciones en los historiales clínicos.

### 8. Conclusión

La combinación de dos pilas permite implementar un mecanismo de deshacer y rehacer sin duplicar los historiales clínicos completos.

El uso de acciones reversibles permite conservar la información necesaria para restaurar el estado anterior y mantener el orden de las atenciones.

La regla de limpiar la pila de rehacer después de una nueva acción garantiza que el comportamiento sea equivalente al de un editor convencional.

# MiniReto 9 — Catálogo de servicios con recursión

## Objetivo

Implementar funciones recursivas para recorrer un catálogo veterinario representado mediante objetos anidados.

Cada categoría contiene:
- `nombre`: nombre de la categoría.
- `servicios`: arreglo de servicios con nombre y precio.
- `subcategorias`: arreglo de categorías que conservan la misma estructura.

El objetivo es contar servicios, listar la jerarquía y calcular la profundidad del catálogo sin establecer una cantidad fija de niveles.

## 1. Diseño recursivo

### Función `contarServicios(categoria)`

**Caso base:**

Cuando una categoría no tiene subcategorías, no se realizan más llamadas recursivas. El resultado corresponde a la cantidad de servicios propios.

**Reducción:**

Se invoca la misma función para cada subcategoría, resolviendo progresivamente ramas más pequeñas del catálogo.

**Combinación:**

Se suman los servicios propios de la categoría actual con los resultados obtenidos de todas sus subcategorías.

**Complejidad:**
- Tiempo: O(n), porque cada categoría y sus servicios se recorren una vez.
- Pila de llamadas: O(h), donde h es la profundidad máxima del catálogo.

### Función `listarCatalogo(categoria, nivel)`

**Caso base:**

Cuando no existen subcategorías, el ciclo `for...of` no ejecuta iteraciones adicionales y la llamada termina.

**Reducción:**

Se invoca la función para cada subcategoría, incrementando el nivel de profundidad.

**Combinación:**

Se imprime primero la categoría actual, después sus servicios y finalmente se recorren sus subcategorías con una sangría adicional.

Se utiliza `"  ".repeat(nivel)` para generar la sangría.

**Complejidad:**
- Tiempo: O(n + s), donde n es la cantidad de categorías y s la cantidad de servicios.
- Pila de llamadas: O(h).

### Función `profundidad(categoria)`

**Caso base:**

Si la categoría no tiene subcategorías, devuelve 1 porque representa un nivel.

**Reducción:**

Calcula recursivamente la profundidad de cada subcategoría.

**Combinación:**

Selecciona la profundidad mayor entre todas las subcategorías y le suma 1 para incluir la categoría actual.

**Complejidad:**
- Tiempo: O(n), porque cada categoría se visita una vez.
- Pila de llamadas: O(h).

## 2. Resultados del catálogo original

| Indicador | Resultado |
|---|---:|
| Total de servicios | 9 |
| Profundidad | 3 |

El catálogo contiene las categorías Consultas, Cirugías y Vacunas.

La rama más profunda tiene tres niveles:

Patitas → Consultas → Especializada.

También existe una rama de tres niveles:

Patitas → Cirugías → Esterilización.

## 3. Prueba de extensión dinámica

Se agregó una subcategoría llamada Oftalmología dentro de Especializada.

Esta nueva categoría contiene el servicio Consulta oftalmológica, con un precio de $120.000.

No fue necesario modificar ninguna de las funciones recursivas.

| Indicador | Original | Actualizado |
|---|---:|---:|
| Servicios | 9 | 10 |
| Profundidad | 3 | 4 |

Esto demuestra que las funciones se adaptan a la estructura de los datos y no dependen de una profundidad previamente definida.

## 4. Traza de la pila de llamadas: Cirugías

Estructura analizada:

- Cirugías: 0 servicios propios.
- Esterilización: 2 servicios.
- Limpieza dental: 1 servicio.

Ejecución:

| Paso | Llamada | Resultado |
|---:|---|---:|
| 1 | contarServicios(Cirugías) | Pendiente |
| 2 | contarServicios(Esterilización) | 2 |
| 3 | Regreso a Cirugías | Acumulado: 2 |
| 4 | contarServicios(Limpieza dental) | 1 |
| 5 | Regreso a Cirugías | Acumulado: 3 |
| 6 | Retorno final de Cirugías | 3 |

Resultado: 3 servicios.

La pila de llamadas conserva el contexto de la categoría que está esperando el resultado de sus subcategorías. Cuando una llamada termina, su resultado vuelve a la función que la invocó.

## 5. Conclusiones

La recursión permite recorrer estructuras de profundidad variable sin escribir ciclos específicos para cada nivel.

Las tres funciones utilizan la misma estructura de datos, pero resuelven problemas diferentes:

- `contarServicios` combina cantidades mediante sumas.
- `listarCatalogo` recorre e imprime los elementos respetando su jerarquía.
- `profundidad` encuentra la rama más larga mediante una comparación de máximos.

La prueba de Oftalmología confirma que el código no necesita cambios cuando se agregan nuevas categorías o niveles.

## 6. Archivos del reto

- `src/catalogo.js`: catálogo y funciones recursivas.
- `pruebas/catalogo.js`: pruebas del catálogo original y actualizado.

## 7. Ejecución

```bash
node src/catalogo.js
```

## Aprendizaje

La recursión permite resolver problemas complejos dividiéndolos en problemas más pequeños de la misma naturaleza. En este caso, cada categoría es un catálogo independiente que puede contener otros catálogos.

# MiniReto 10 — Búsquedas y cálculos recursivos

## Objetivo

Ampliar el catálogo veterinario con funciones recursivas que permitan buscar servicios, obtener sus rutas jerárquicas, calcular paquetes con descuento y filtrar servicios por precio.

## 1. Diseño de las funciones

### `buscarServicio(categoria, nombre)`

**Caso base:**
Se encuentra el servicio en la categoría actual y se devuelve inmediatamente su objeto. Si se terminan todas las ramas sin encontrarlo, se devuelve `null`.

**Reducción:**
Buscar el servicio en cada subcategoría mediante una nueva llamada recursiva.

**Combinación:**
No se necesita combinar varios resultados. Se utiliza retorno temprano para devolver el primer servicio encontrado.

**Complejidad:** O(n + s) en el peor caso, donde n es el número de categorías y s el número de servicios.

### `rutaDeServicio(categoria, nombre)`

**Caso base:**
Cuando se encuentra el servicio, se devuelve la ruta actual junto con su nombre. Si se recorren todas las ramas y no aparece, se devuelve `null`.

**Reducción:**
Descender a cada subcategoría, llevando la ruta de las categorías anteriores.

**Combinación:**
Construir un nuevo arreglo que contiene la ruta actual y el nombre del servicio encontrado.

**Complejidad:** O(n + s) de recorrido en el peor caso, con trabajo adicional proporcional a la construcción de las rutas.

### `sumarPrecios(categoria)`

**Caso base:**
Una categoría sin subcategorías devuelve la suma de sus servicios propios. Si está vacía, devuelve 0.

**Reducción:**
Calcular recursivamente el subtotal de cada subcategoría.

**Combinación:**
Sumar los precios propios de la categoría actual con los subtotales de todas sus subcategorías.

**Complejidad:** O(n + s).

### `precioPaquete(categoria)`

Esta función no necesita recorrer directamente el árbol. Utiliza `sumarPrecios()` para obtener el subtotal completo y después aplica el 10 % de descuento una sola vez.

Fórmula:

Precio final = subtotal × 0,90.

**Complejidad:** O(n + s), heredada de `sumarPrecios()`.

### `serviciosEnRango(categoria, min, max)`

**Caso base:**
Una categoría vacía no agrega servicios al resultado y no tiene subcategorías que recorrer.

**Reducción:**
Buscar recursivamente en cada subcategoría.

**Combinación:**
Agregar los servicios propios que cumplen el rango y combinar los resultados de las subcategorías.

Los límites son inclusivos.

**Complejidad:** O(n + s), sin contar el almacenamiento del resultado.

## 2. Pruebas de búsqueda

| Servicio | Resultado |
|---|---|
| Rabia | Encontrado |
| Gata | Encontrado |
| Peluquería | No encontrado, devuelve null |

La búsqueda se realiza en profundidad y se detiene cuando encuentra la primera coincidencia.

Si existen servicios con nombres repetidos, se devuelve la primera coincidencia según el orden de recorrido.

## 3. Rutas jerárquicas

Para el servicio Gata:

```text
Patitas
└── Cirugías
    └── Esterilización
        └── Gata
```

Resultado:

```javascript
[
    "Patitas",
    "Cirugías",
    "Esterilización",
    "Gata"
]
```

Para Peluquería se devuelve `null`.

La ruta se construye utilizando arreglos nuevos para evitar modificar el contexto de las llamadas anteriores.

## 4. Cálculo del paquete de Cirugías

Servicios incluidos:

| Servicio | Precio |
|---|---:|
| Gata | $280.000 |
| Perra | $350.000 |
| Con anestesia | $150.000 |
| **Subtotal** | **$780.000** |

Descuento:

$780.000 × 10 % = $78.000.

Precio final:

$780.000 - $78.000 = **$702.000**.

## 5. Error común: aplicar el descuento en cada llamada recursiva

Una implementación incorrecta podría aplicar el 10 % al subtotal de cada categoría.

Esto provoca que los descuentos se acumulen.

| Categoría | Subtotal original | Resultado con descuento |
|---|---:|---:|
| Esterilización | $630.000 | $567.000 |
| Limpieza dental | $150.000 | $135.000 |
| Cirugías | $780.000 | $631.800 incorrectos |

El resultado incorrecto se obtiene así:

($567.000 + $135.000) × 0,90 = $631.800.

La diferencia con el resultado correcto es de $70.200.

El error ocurre porque el descuento se aplica a las subcategorías y después vuelve a aplicarse al resultado de la categoría principal.

**Solución:** separar la suma recursiva del cálculo comercial del descuento.

`sumarPrecios()` recorre el árbol y devuelve el subtotal sin descuentos. `precioPaquete()` aplica el descuento una sola vez.

## 6. Servicios en rango

Rango solicitado: $80.000 a $150.000.

| Servicio | Precio |
|---|---:|
| Consulta a domicilio | $90.000 |
| Dermatología | $110.000 |
| Cardiología | $130.000 |
| Con anestesia | $150.000 |
| Triple felina | $85.000 |

Total: 5 servicios.

Se utiliza un recorrido completo porque pueden existir coincidencias en diferentes ramas.

## 7. Casos borde

Se verificaron los siguientes escenarios:

- Servicio existente en una categoría cercana a la raíz.
- Servicio existente en una categoría profunda.
- Servicio inexistente.
- Categoría sin servicios ni subcategorías.
- Paquete de una categoría sin servicios.
- Rango sin coincidencias.
- Límites del rango inclusivos.

## 8. Archivos

- `src/catalogo.js`: funciones recursivas del catálogo.
- `pruebas/busquedas-catalogo.js`: pruebas de búsqueda, rutas, paquetes y rangos.

## 9. Ejecución

```bash
node pruebas/busquedas-catalogo.js
```

## Conclusiones

Este reto amplía el uso de la recursión mediante diferentes estrategias:

- Retorno temprano para búsquedas.
- Construcción de arreglos para conservar rutas.
- Acumulación de resultados para cálculos.
- Combinación de arreglos para filtrar información de múltiples ramas.

La separación entre `sumarPrecios()` y `precioPaquete()` demuestra la importancia de dividir responsabilidades: una función resuelve el recorrido de los datos y otra aplica la regla de negocio.

El catálogo puede seguir creciendo en profundidad sin necesidad de modificar las funciones recursivas.

## MiniReto: Operaciones recursivas sobre listas enlazadas

### Objetivo

Implementar operaciones recursivas sobre la lista enlazada del motor clínico y compararlas con sus equivalentes iterativas, analizando el consumo de memoria de la pila de llamadas.

### Implementaciones

Se agregaron los siguientes métodos a `ListaEnlazada`:

- `tamanioRecursivo()`: cuenta los nodos mediante llamadas recursivas.
- `costoTotalRecursivo()`: suma el costo de las atenciones.
- `buscarRecursivo(condicion)`: devuelve el primer dato que cumple una condición.
- `imprimirAlReves()`: imprime los nodos desde el último hasta el primero.

Cada operación utiliza una función auxiliar que recibe el nodo actual y tiene como caso base la referencia `null`.

### La pila de llamadas y la impresión inversa

Para implementar `imprimirAlReves()` se realizó la llamada recursiva antes de ejecutar `console.log()`.

Esto hace que la función avance hasta el último nodo y, cuando alcanza el caso base, comience a regresar por las llamadas pendientes.

La pila de llamadas conserva los contextos de ejecución de los nodos anteriores. Por esa razón, permite imprimir la lista en orden inverso sin utilizar arreglos ni pilas explícitas.

### Verificación de resultados

Se compararon las versiones iterativas y recursivas utilizando los historiales de Lola, Toby y Mía.

| Mascota | Atenciones | Costo total |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

Las operaciones recursivas produjeron los mismos resultados que sus equivalentes iterativas.

### Experimento de desbordamiento

Se generó una lista enlazada con 100.000 atenciones y se ejecutó `tamanioRecursivo()` dentro de un bloque `try/catch`.

**Resultado observado:** [Registrar aquí si se produjo el error y el mensaje exacto de la ejecución].

El desbordamiento ocurre porque cada llamada recursiva necesita mantener un contexto de ejecución pendiente en la pila de llamadas. Al recorrer una lista muy grande, la profundidad de la recursión puede superar el límite permitido por el motor de JavaScript y producir `RangeError: Maximum call stack size exceeded`.

La versión iterativa utiliza una variable para recorrer los nodos, por lo que no acumula una llamada por cada elemento.

### Comparación de complejidad

| Operación | Versión | Tiempo | Memoria auxiliar |
|---|---|---:|---:|
| Tamaño | Iterativa | O(1) | O(1) |
| Tamaño | Recursiva | O(n) | O(n) |
| Costo total | Iterativa | O(n) | O(1) |
| Costo total | Recursiva | O(n) | O(n) |
| Búsqueda | Iterativa | O(n) | O(1) |
| Búsqueda | Recursiva | O(n) | O(n) |
| Impresión inversa | Iterativa con pila | O(n) | O(n) |
| Impresión inversa | Recursiva | O(n) | O(n) |

### Decisiones de diseño

Se conservarán como oficiales las versiones iterativas de tamaño, costo total y búsqueda. Estas operaciones pueden ejecutarse sobre historiales grandes sin consumir memoria proporcional a la cantidad de nodos en la pila de llamadas.

Para la impresión inversa se conservará la implementación recursiva como demostración de la capacidad de la pila de llamadas para recorrer la estructura en sentido inverso sin utilizar estructuras auxiliares explícitas.

### Conclusión

La recursión permite expresar naturalmente operaciones sobre listas enlazadas, ya que cada nodo contiene una referencia al resto de la estructura.

Sin embargo, la claridad del código no implica necesariamente un menor consumo de recursos. Las operaciones recursivas tienen un costo espacial O(n) debido a la pila de llamadas y pueden provocar desbordamientos cuando la lista es demasiado grande.

La elección entre iteración y recursión debe considerar el tamaño de los datos, el consumo de memoria y la finalidad de cada operación.