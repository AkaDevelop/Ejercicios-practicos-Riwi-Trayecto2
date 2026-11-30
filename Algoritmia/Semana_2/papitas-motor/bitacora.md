# Bitácora — Patitas Motor

## 1. Objetivo

Construir una representación básica de una lista enlazada utilizando nodos creados manualmente en JavaScript.

## 2. Implementación del nodo

Se creó la clase `Nodo`, que contiene dos propiedades:

- `dato`: almacena un objeto con la información de una atención veterinaria.
- `siguiente`: almacena la referencia al próximo nodo o `null` cuando no existe otro elemento.

## 3. Historial clínico de Lola

Se crearon tres nodos:

| Fecha | Motivo | Veterinario | Costo |
|---|---|---|---:|
| 02/02 | Vacunación | Dra. Ríos | $85.000 |
| 15/03 | Control de peso | Dr. Gómez | $40.000 |
| 20/05 | Limpieza dental | Dra. Ríos | $150.000 |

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

| Operación | Complejidad |
|---|---|
| Crear un nodo | O(1) |
| Enlazar dos nodos | O(1) |
| Recorrer el historial | O(n) |
| Calcular el costo total | O(n) |

El recorrido utiliza O(1) de espacio auxiliar, porque solamente necesita una referencia temporal y un acumulador.