# 📓 Bitácora — Café Origen v0.1

## 📖 Diccionario de datos

Cada venta es un objeto con los siguientes campos:

| Campo      | Tipo     | Descripción                     |
|------------|----------|---------------------------------|
| `id`       | `number` | Identificador de la venta       |
| `fecha`    | `string` | Fecha de la venta               |
| `cliente`  | `string` | Tipo o nombre del cliente       |
| `producto` | `string` | Producto vendido                |
| `ciudad`   | `string` | Ciudad donde se hizo la venta   |
| `cantidad` | `number` | Unidades vendidas               |
| `precio`   | `number` | Precio por unidad               |

### ⚠️ Casos borde detectados

- **Clientes**: el mismo tipo de cliente se repite varias veces en la muestra.
- **Ciudades**: el formato no es uniforme; hay nombres en mayúscula, en minúscula y con o sin tildes (problema de *case sensitivity*).
- **Cantidades**: hay registros con `cantidad = 0`, lo que significa que no se vendió nada.

**Decisión:** normalizar y ordenar los datos para que sean consistentes e identificables (por ejemplo, ciudades en minúscula y ventas con cantidad mayor a 0).

## 🧮 Pseudocódigo de los indicadores

Lo que se pide calcular:

- Cuánto se vendió (total de ventas).
- Cantidad de unidades (cuánto salió).
- Venta mayor.
- Promedio de compra (total dividido entre la cantidad).

**1. Cuánto se vendió**

```
Algoritmo cuantoSeVendio(ventas)
    entero acum = 0, i
    para (i = 0 hasta ventas.length - 1, i++)
        acum = acum + ventas.precio[i] * ventas.cantidad[i]
    fin para
    return acum
```

**2. Venta más grande**

```
Algoritmo ventaMasGrande(ventas)
    real vMY = ventas.precio[0] * ventas.cantidad[0]
    entero i
    para (i = 1 hasta ventas.length - 1, i++)
        si vMY < ventas.precio[i] * ventas.cantidad[i] entonces
            vMY = ventas.precio[i] * ventas.cantidad[i]
        fin si
    fin para
    return vMY
```

**3. Cantidad vendida**

```
Algoritmo cantidadVendida(ventas)
    entero acum = 0, i
    para (i = 0 hasta ventas.length - 1, i++)
        acum = acum + ventas.cantidad[i]
    fin para
    return acum
```

**4. Promedio del ticket**

```
Algoritmo promedioTicket(ventas)
    real prom
    real tot = cuantoSeVendio(ventas)
    entero cantidad = cantidadVendida(ventas)

    prom = tot / cantidad

    return prom
```

## 🔍 Preguntas guía del análisis

| Pregunta | Respuesta |
|----------|-----------|
| ¿Qué recorro? | El arreglo de ventas. |
| ¿Qué filtro? | Las ventas cuya cantidad sea mayor a 0. |
| ¿Qué transformo? | El arreglo, para obtener cantidades o valores específicos. |
| ¿Qué acumulo? | Las ventas por ciudad. |
| ¿Cómo agrupo? | Con `reduce`, usando claves concretas (ciudad, producto) como llaves de un objeto. |

## 📈 Predicción y medición de operaciones

### Predicción previa

Antes de ejecutar `node src/medir.js`, predigo que al multiplicar `n` por 10:

| Función | Predicción |
|---------|------------|
| `totalVendido` | Las visitas crecen 10 veces; operaciones proporcionales a `n`. |
| `ventaMayor` | Las visitas y comparaciones crecen aproximadamente 10 veces; operaciones proporcionales a `n`. |
| `totalPorCiudad` | Las visitas y comparaciones crecen 10 veces; operaciones proporcionales a `n`. |
| `primeraVenta` | Las operaciones no crecen: solo consulta la primera venta. |

Para este conteo, una operación es una visita a un elemento o una comparación explícita del algoritmo. El contador suma ambas categorías en `operaciones`; no incluye asignaciones ni el control interno del bucle.

### Resultados

La tabla de `src/medir.js` muestra los siguientes conteos para las cuatro entradas. Son deterministas porque los contadores dependen de `n`, no de los valores aleatorios generados:

| `n` | `totalVendido` | `ventaMayor` | `totalPorCiudad` | `primeraVenta` |
|----:|---------------:|-------------:|-----------------:|----------------:|
| 100 | 100 | 200 | 200 | 2 |
| 1.000 | 1.000 | 2.000 | 2.000 | 2 |
| 10.000 | 10.000 | 20.000 | 20.000 | 2 |
| 100.000 | 100.000 | 200.000 | 200.000 | 2 |

Al pasar de 100 a 1.000 ventas, las tres primeras funciones multiplican por 10 sus operaciones, mientras `primeraVenta` permanece en 2. Esto coincide con la predicción.

### Clasificación Big O

- **`totalVendido`: O(n).** Recorre todas las ventas una vez y suma su valor; el contador registra `n` visitas.
- **`ventaMayor`: O(n).** Visita las ventas y compara cada una con el máximo actual; sus operaciones son `2n` para entradas no vacías.
- **`totalPorCiudad`: O(n).** Recorre una vez las ventas y consulta/acumula el total de cada ciudad; registra una visita y una comparación por elemento.
- **`primeraVenta`: O(1).** Comprueba si el arreglo está vacío y, si no, lee solo su primer elemento; registra 2 operaciones para estos tamaños.
- **`generarVentas`: O(n).** Su bucle crea una venta por iteración hasta completar `n`.

Ninguna de las funciones medidas es `O(n²)`: no hay bucles anidados ni se compara cada elemento con todos los demás.

## Clientes recurrentes: traza y tiempo de ejecución

La función `clientesRecurrentes` compara cada venta con todas las demás. Con los 12 registros de `src/datos.js`, devuelve `["C01", "C02", "C03"]`; `node src/verificar.js` confirmó ese resultado.

### Traza para cinco ventas

Para contar, considero las comparaciones de identificadores, la comprobación `apariciones > 1` y las comparaciones que realiza `recurrentes.includes`. No cuento las condiciones de control de los bucles.

Traza usada: clientes `[C01, C02, C01, C03, C02]`.

| Venta revisada | Igualdades del bucle interno | Apariciones | Comparaciones de `includes` | Comparaciones totales |
|---------------|-----------------------------:|------------:|---------------------------:|---------------------:|
| C01 | 5 | 2 | 0 | 6 |
| C02 | 5 | 2 | 1 | 7 |
| C01 | 5 | 2 | 1 | 7 |
| C03 | 5 | 1 | 0 | 6 |
| C02 | 5 | 2 | 2 | 8 |
| **Total** | **25** |  | **4** | **34** |

El bucle doble hace `n × n = n²` comparaciones de clientes (25 para cinco ventas). La comprobación de apariciones agrega `n` comparaciones y `includes` agrega más búsquedas; en el peor caso, su costo también puede ser cuadrático. Por tanto, el total sigue siendo **O(n²)**.

### Tiempos medidos

`src/medir.js` midió la función con `console.time` y `console.timeEnd`. La generación de las ventas queda fuera del intervalo cronometrado.

| Ventas (`n`) | Tiempo |
|-------------:|-------:|
| 1.000 | 8,637 ms |
| 2.000 | 25,001 ms |
| 4.000 | 102,232 ms |
| 8.000 | 519,158 ms |
| 16.000 | 1,630 s |
| 100.000 | 97,065 s |

Al duplicar `n`, el modelo cuadrático predice aproximadamente cuatro veces más trabajo. Los cocientes observados entre tamaños consecutivos fueron aproximadamente 2,89; 4,09; 5,08 y 3,14. No son exactamente cuatro por el ruido de ejecución, pero el tiempo aumenta de forma pronunciada.

Antes de ejecutar 100.000 ventas, extrapolé desde 16.000: `1,630 s × (100.000 / 16.000)² ≈ 63,66 s`, menos de dos minutos. Por eso se ejecutó; tardó 97,065 s. Usando esa medición, para 1.000.000 la extrapolación cuadrática es `97,065 s × 100 ≈ 9.706,5 s`, es decir, alrededor de **2 h 42 min**. Es una estimación, no una garantía: el tiempo real depende del equipo y de la ejecución.

### Costo oculto de `includes`

`recurrentes.includes(cliente)` busca el cliente recorriendo la lista de recurrentes hasta encontrarlo o llegar al final. Como puede ejecutarse para muchas ventas y la lista puede crecer con `n`, esas búsquedas pueden sumar O(n²) comparaciones en el peor caso. Se suma al bucle doble: no cambia su clasificación asintótica, pero sí aumenta el trabajo y el tiempo reales.

### Conclusión para la gerente

La versión de fuerza bruta se vuelve lenta porque, para revisar cada venta, vuelve a buscar coincidencias en toda la lista; además, repite búsquedas en la lista de clientes que ya encontró. El reporte actual evita ese costo usando `clientesRecurrentesSet`.

## Comparación de `totalCiudad`

### Dos implementaciones

`totalCiudadCadena` normaliza con `map`, selecciona con `filter`, calcula cada venta con otro `map` y suma con `reduce`. `totalCiudadUnaPasada` normaliza la ciudad buscada una vez y compara/acumula cada venta dentro de un solo ciclo, sin crear arreglos intermedios.

La verificación genera 10.000 ventas y compara ambas funciones para Medellín, Bogotá, Cali y Pereira. En cada caso deben devolver el mismo total.

| Versión | Pasadas de métodos/ciclo | Visitas aproximadas | Arreglos nuevos | Tiempo | Espacio adicional |
|---------|--------------------------|--------------------:|----------------:|--------|------------------:|
| `totalCiudadCadena` | 4: `map`, `filter`, `map`, `reduce` | `2n + 2m`, con `m` coincidencias (`m ≤ n`) | 3 | O(n) | O(n) |
| `totalCiudadUnaPasada` | 1 ciclo | `n` | 0 | O(n) | O(1) |

En la versión encadenada, los dos primeros métodos recorren las `n` ventas. El segundo `map` y `reduce` recorren las `m` ventas filtradas. Por eso el trabajo es `2n + 2m`, que como máximo es `4n`. Aunque hace cuatro pasadas de métodos, Big O elimina el factor constante: ambas versiones son **O(n)** en tiempo. La diferencia importante es que la cadena conserva varios arreglos intermedios y la versión de una pasada solo mantiene el acumulador.

### Complejidad espacial del motor

La tabla cuenta la memoria adicional y los resultados devueltos, pero no el arreglo de entrada. `c` representa ciudades distintas, `p` productos distintos y `r` clientes recurrentes.

| Función | Espacio adicional | Motivo |
|---------|-------------------|--------|
| `valorVendido` | O(1) | Devuelve un número. |
| `registrarOperacion` | O(1) | Actualiza campos del contador recibido. |
| `totalVendido`, `unidadesVendidas`, `ventaMayor`, `promedio` | O(1) | Usan acumuladores/variables; no crean colecciones. |
| `ventasPorCiudad`, `ventasPorCiudadM`, `totalCiudadUnaPasada` | O(1) | Recorren con un acumulador escalar. |
| `totalCiudadCadena` | O(n) | Crea tres arreglos intermedios con `map`, `filter` y `map`. |
| `totalVendidoM`, `unidadesVendidasM`, `ventasDelDia`, `primeraVenta` | O(1) | `reduce` conserva un escalar; `primeraVenta` devuelve una referencia existente. |
| `totalPorCiudad` | O(c), peor caso O(n) | El objeto `totales` guarda una entrada por ciudad distinta. Con las cuatro ciudades fijas del generador, en esos datos el espacio es O(1); para ciudades arbitrarias puede crecer con `n`. |
| `unidadesPorProduct` | O(p), peor caso O(n) | El objeto de salida guarda una clave por producto distinto. |
| `topProductosPorValor` | O(p), peor caso O(n) | Crea un objeto por producto y arreglos de entradas/resultados para ordenar y seleccionar. |
| `ventasValidas` | O(n) | `filter` crea un arreglo de ventas válidas. |
| `resumenVentas` | O(n) | Filtra y crea un arreglo nuevo de resúmenes. |
| `clientesRecurrentes` | O(r), peor caso O(n) | El arreglo devuelto guarda clientes recurrentes; `includes` no crea otro arreglo. |
| `generarVentas` | O(n) | El arreglo de salida contiene `n` ventas. |

Aunque el generador actual solo usa cinco productos, `topProductosPorValor` y `unidadesPorProduct` se clasifican en general por la cantidad de productos distintos: para entradas arbitrarias puede ser proporcional a `n`. Lo mismo aplica a `totalPorCiudad` con ciudades no limitadas a las cuatro actuales.

### Decisión

Se conservan ambas funciones para comparar estilos, pero el reporte usa `totalCiudadUnaPasada`. La cadena de métodos expresa bien los pasos y puede ser más fácil de leer; la versión de una pasada mantiene la misma complejidad O(n), evita tres arreglos temporales y requiere menos memoria. Para procesar ventas en el motor, priorizo ese menor uso de recursos.

## Revisión del informe de rendimiento

La revisión de un compañero queda pendiente. No registraré una observación ni una respuesta como reales hasta recibirlas. Cuando un compañero comparta su comentario sobre `RENDIMIENTO.md`, se añadirá aquí la observación y la respuesta correspondiente.

## Método de solución: clientes recurrentes

### Entender el problema

- **Entrada:** arreglo de ventas; cada elemento tiene un identificador de cliente en `cliente`.
- **Salida:** arreglo de identificadores únicos de clientes que aparecen en más de una venta.
- **Restricciones:** no se modifica la entrada; una lista vacía produce `[]`; los identificadores se comparan como cadenas exactas. El orden de salida no es requisito, así que las pruebas ordenan los resultados antes de compararlos.

### Ejemplos y casos borde

| Ventas (clientes) | Resultado |
|---|---|
| `[]` | `[]` |
| `[C01]` | `[]` |
| `[C01, C01, C01]` | `[C01]` |
| `[C01, C02, C03]` | `[]` |
| Día 1 | `[C01, C02, C03]` |

### Fuerza bruta

`clientesRecurrentes` recorre las ventas y, para cada una, vuelve a recorrer el arreglo completo para contar las apariciones. El bucle doble hace `n²` comparaciones; `recurrentes.includes` añade búsquedas lineales en la lista acumulada. El tiempo es O(n²) en el peor caso y la lista de salida usa O(r) espacio, hasta O(n).

### Optimización con `Set`

`clientesRecurrentesSet` mantiene `vistos` y `recurrentes`. Si el cliente ya está en `vistos`, lo agrega a `recurrentes`; si no, lo registra como visto. Cada venta se procesa una vez. Con operaciones promedio O(1) de `Set`, el tiempo esperado es O(n) y el espacio es O(u), donde `u` es la cantidad de clientes distintos.

### Optimización con `Map`

`comprasPorCliente` cuenta cada cliente en un `Map` y devuelve las claves cuyo conteo es mayor que uno. Cuenta con un recorrido y filtra las claves únicas, así que el tiempo esperado es O(n) y el espacio O(u). Es preferible cuando además se necesita conocer el número de compras de cada cliente.

Las versiones rápidas intercambian memoria por tiempo: guardan clientes vistos o conteos en estructuras adicionales O(u), pero eliminan la repetición de comparaciones de la fuerza bruta. Para el reporte, que solo necesita los identificadores repetidos, se eligió `clientesRecurrentesSet`; `comprasPorCliente` queda disponible cuando se necesiten los conteos.

### Verificación

Las tres funciones devuelven los mismos clientes, comparando sus resultados ordenados:

- Datos del Día 1: `C01`, `C02` y `C03`.
- 5.000 ventas generadas.
- Casos borde: arreglo vacío, una compra, todas las compras del mismo cliente y todos los clientes únicos.

`node src/verificar.js` pasó estas comprobaciones.

### Mediciones comparativas

`node src/medir.js` genera una entrada por tamaño y reporta la mediana de cinco ejecuciones después de una ejecución de calentamiento. Los tiempos están en milisegundos:

| Ventas | Fuerza bruta `clientesRecurrentes` | `clientesRecurrentesSet` | `comprasPorCliente` |
|------:|-----------------------------------:|-------------------------:|--------------------:|
| 1.000 | 7,683 | 0,109 | 0,156 |
| 10.000 | 721,491 | 0,463 | 0,501 |
| 100.000 | Omitida (O(n²)) | 5,983 | 5,546 |

La fuerza bruta se midió hasta 10.000: extrapolar desde ahí anticipa alrededor de 72 segundos a 100.000, y una medición previa de ese tamaño tardó 97,065 segundos. Se omitió repetir ese caso costoso. Al multiplicar `n` por diez, las versiones `Set` y `Map` crecen aproximadamente en proporción a `n`; sus variaciones pequeñas se deben al ruido de ejecución. La original aumenta aproximadamente cien veces, como predice O(n²).

## Campaña de fin de año: complementos y frecuencias

### Entender las entradas, salidas y restricciones

- `comboRegalo` recibe el catálogo de productos y precios, y un valor objetivo; devuelve dos nombres de productos distintos cuya suma es exacta, o `null`. No se reutiliza el mismo producto para completar una tarjeta.
- `productoEstrellaPorCiudad` recibe ventas y devuelve un `Map` de ciudad normalizada a producto con mayor número de registros. Cuenta apariciones, no unidades; en empate conserva el primer producto visto en esa ciudad.
- `primerClienteUnico` recibe ventas en orden de temporada y devuelve el identificador del primer cliente cuya frecuencia total sea uno, o `null`.
- Las funciones no mutan las entradas. El catálogo tiene ocho productos y los importes son enteros en pesos.

### Ejemplos y casos borde

| Entrada | Resultado esperado |
|---|---|
| Tarjeta de 87.000 | `Origen Huila 500 g` + `Origen Sierra 500 g` |
| Tarjeta de 61.000 | `Origen Nariño 250 g` + `Taza de cerámica` |
| Tarjeta de 100.000 | `null` |
| Sin ventas para producto estrella | `Map` vacío |
| Sin ventas o sin clientes únicos | `null` para el primer cliente único |
| Ventas con empate de productos en una ciudad | Gana el que apareció primero |

### Fuerza bruta para el combo

`comboRegaloFuerzaBruta` prueba todos los pares con índices `i < j`, comprueba que sean productos distintos y compara la suma con el valor objetivo. Para `p` productos realiza hasta `p(p-1)/2` pruebas: O(p²) tiempo y O(1) espacio adicional. Con los ocho artículos del catálogo, el máximo son 28 pares.

### Optimización del combo con `Map`

`comboRegalo` recorre el catálogo una vez. Para cada precio consulta el complemento `valor - precio` en un `Map` de precios vistos; si está, devuelve la pareja, y si no, registra el producto actual. Su tiempo esperado es O(p) y su espacio O(p). El `Map` conserva candidatos distintos por precio para no emparejar un producto consigo mismo.

Traza para 87.000, siguiendo el orden de `src/catalogo.js`:

| Producto revisado | Precio | Complemento buscado | Estado del `Map` / resultado |
|---|---:|---:|---|
| Origen Nariño 250 g | 26.000 | 61.000 | No está; se guarda 26.000. |
| Origen Huila 500 g | 42.000 | 45.000 | No está; se guarda 42.000. |
| Origen Sierra 500 g | 45.000 | 42.000 | Está: se devuelve Huila 500 g + Sierra 500 g. |

La búsqueda termina en la tercera revisión; las dos primeras dejan sus precios disponibles para la consulta del complemento.

### Conteo por ciudad y primer cliente único

`productoEstrellaPorCiudad` usa un `Map` de ciudades a mapas de frecuencias por producto. Cuenta cada venta y luego busca el máximo en los pares ciudad-producto acumulados. Si hay `n` ventas y `q` pares distintos, el tiempo esperado es O(n+q), que queda en O(n) porque `q ≤ n`; el espacio es O(q).

`primerClienteUnico` hace dos recorridos: el primero cuenta compras por cliente en un `Map`; el segundo vuelve al orden original y devuelve el primer cliente cuyo conteo sea uno. Su tiempo esperado es O(n) y el espacio O(u), con `u` clientes distintos.

### Verificación

`node src/verificar.js` confirma:

- Los combos de 87.000 y 61.000, y que 100.000 no tiene pareja.
- El producto estrella por ciudad y `C04` como primer cliente único en los 12 datos del Día 1.
- Los casos vacíos y empates indicados.

### Complejidad

| Función | Tiempo | Espacio adicional |
|---|---|---|
| `comboRegaloFuerzaBruta` | O(p²) | O(1) |
| `comboRegalo` con `Map` | O(p) esperado | O(p) |
| `productoEstrellaPorCiudad` | O(n) esperado | O(q), hasta O(n) |
| `primerClienteUnico` | O(n) esperado | O(u), hasta O(n) |

## Mejor semana y par bajo presupuesto

### Ventana de tamaño fijo: entradas y salida

Las funciones reciben un arreglo de totales diarios (`dias`) y un tamaño de ventana `k`. Devuelven `{ total, diaInicio }`, donde `diaInicio` es un número de día basado en 1. Se requiere `1 ≤ k ≤ dias.length`; si no se cumple, ambas funciones lanzan `RangeError`. Si hay varios máximos, se conserva la semana que empieza primero.

La fuerza bruta `mejorSemanaBruta` suma desde cero cada bloque de `k` días. Hace O((n-k+1)k) trabajo, O(nk), que se vuelve O(n²) si `k` crece con `n`; con el tamaño fijo `k=7`, es O(n). Usa O(1) espacio adicional.

`mejorSemana` suma primero los siete días iniciales. Después, para avanzar una posición, añade el día que entra y resta el que sale. Su tiempo es O(n) y su espacio adicional O(1).

### Traza de las primeras posiciones de septiembre

| Inicio | Ventana de días | Cálculo del desplazamiento | Total (miles de pesos) |
|------:|---|---|---:|
| 1 | 1–7 | 320+410+280+390+510+620+700 | 3.230 |
| 2 | 2–8 | 3.230−320+300 | 3.210 |
| 3 | 3–9 | 3.210−410+290 | 3.090 |

La mejor semana completa es la que empieza el **día 24**, con total de **3.670** miles de pesos.

### Verificación y tiempos

La fuerza bruta y la ventana deslizante coinciden en los 30 días de septiembre y en 100.000 días generados al azar. `src/medir.js` compara medianas de cinco ejecuciones después de una ejecución de calentamiento:

| Días | `mejorSemanaBruta` | `mejorSemana` |
|---:|---:|---:|
| 30 (septiembre) | 0,004 ms | 0,003 ms |
| 100.000 aleatorios, k=7 | 1,008 ms | 0,168 ms |

Para `k=7`, ambas crecen linealmente respecto de `n`, pero la ventana evita volver a sumar los siete elementos en cada inicio. La fuerza bruta general es O(nk); la optimizada es O(n).

### Par más cercano al presupuesto

`parMasCercano` recibe objetos de catálogo con `producto` y `precio`, ordena una copia por precio y usa dos punteros: si la suma excede el presupuesto, baja el puntero derecho; si cabe, registra la mejor suma y avanza el izquierdo. Devuelve `{ productos, total }` o `null`; el catálogo original no cambia.

Traza para un presupuesto de 100.000 pesos, con precios ordenados:

| Izquierdo | Derecho | Suma | Acción |
|---|---|---:|---|
| Filtros 18.000 | Molino 120.000 | 138.000 | Excede; mover derecho. |
| Filtros 18.000 | Prensa 95.000 | 113.000 | Excede; mover derecho. |
| Filtros 18.000 | Huila 1 kg 79.000 | 97.000 | Mejor hasta ahora; mover izquierdo. |
| Nariño 26.000 | Huila 1 kg 79.000 | 105.000 | Excede; mover derecho. |
| Nariño 26.000 | Sierra 45.000 | 71.000 | Cabe, no mejora 97.000; mover izquierdo. |
| Taza 35.000 | Sierra 45.000 | 80.000 | Cabe, no mejora; mover izquierdo. |
| Huila 42.000 | Sierra 45.000 | 87.000 | Cabe, no mejora; los punteros se encuentran. |

La respuesta es Filtros de papel x100 + Origen Huila 1 kg, por 97.000 pesos. Para 140.000 se obtiene Sierra 500 g + Prensa francesa, exactamente 140.000; con 40.000 no hay pareja porque los dos precios menores suman 44.000.

Si hay `p` productos, ordenar cuesta O(p log p), la búsqueda con dos punteros O(p), y el total O(p log p). La copia ordenada usa O(p) espacio adicional. Si la entrada ya estuviera ordenada y se evitara copiar/ordenar, la búsqueda sería O(p) y O(1) espacio auxiliar.

## Cierre semanal: resumen de MiniRetos y estrategias

| MiniReto | Qué se construyó | Estrategia aplicada |
|---|---|---|
| Exploración del Día 1 | Se inspeccionaron los 12 registros, su estructura y casos de datos como cantidades cero y ciudades con mayúsculas distintas. | Se partió de ejemplos reales y se identificaron las entradas, salidas y restricciones antes de calcular. |
| Indicadores básicos | Se implementaron total, unidades, promedio, venta mayor y total por ciudad con ciclos. | Se eligió un recorrido lineal con acumuladores; el máximo conserva el mejor valor visto. |
| Agrupaciones y datos confiables | Se añadieron `filter`, `map`, `reduce`, rankings, resúmenes y verificaciones de que la entrada no se mute. | Se separaron transformación, selección y agregación, y se compararon resultados con los datos originales. |
| Generación, medición y Big O | Se creó `generarVentas`, contadores de operaciones y tablas para varios tamaños. | Se predijo el crecimiento antes de medir y se contrastó el conteo real con O(1), O(n) y O(n²). |
| Clientes recurrentes | Se mantuvo la búsqueda original y se añadieron versiones con `Set` y `Map`. | Se reemplazaron búsquedas anidadas por una estructura de claves: `Set` si solo se necesitan clientes repetidos, `Map` si también interesan sus frecuencias. |
| Total por ciudad y espacio | Se comparó la cadena `map`/`filter`/`map`/`reduce` con una sola pasada. | Se normalizó la ciudad buscada una vez y se acumuló en el mismo ciclo para evitar arreglos intermedios; se documentó el intercambio tiempo-memoria. |
| Campaña y frecuencias | Se resolvieron complementos de precios, producto más frecuente por ciudad y primer cliente único. | El `Map` guarda complementos y frecuencias, evitando probar repetidamente los mismos pares o volver a contar cada cliente. |
| Mejor semana y presupuesto | Se implementó fuerza bruta como referencia, ventana deslizante para semanas y dos punteros para pares bajo presupuesto. | La ventana reutiliza la suma anterior quitando el dato saliente y agregando el entrante; los punteros reducen el espacio de búsqueda sobre una copia ordenada. |
| Reporte v1.0 | Se integraron las variantes optimizadas, se añadió selección del Día 1 o de `n` ventas y se acotó la salida a muestras legibles. | Se reutilizaron resultados ya calculados, se evitó recalcular el total para el promedio y se comparó el tiempo de cálculo con v0.1. |

El reporte se ejecuta con `node src/reporte.js` para el Día 1 o con `node src/reporte.js 100000` para datos generados. `node src/medirReportes.js` compara las versiones sobre 10.000 y 100.000 ventas; la medición excluye generación e impresión y está detallada en `RENDIMIENTO.md`.

La estrategia común fue entender y probar primero, registrar una solución directa como referencia, identificar el trabajo repetido, escoger la estructura o técnica que lo evita y verificar que la versión optimizada conserva el resultado. También se anotaron sus costos espaciales para no tratar una mejora temporal como gratuita.
