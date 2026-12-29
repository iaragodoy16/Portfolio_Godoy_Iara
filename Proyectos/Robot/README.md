# Planificador de rutas para robot Unitree G1

**Año:** 2026  
**Materia:** Programación III  
**Integrantes:** Iara Godoy, Andrés Lescano y Mateo Latigano  
**Algoritmo:** Greedy (búsqueda voraz)  
**Entorno:** Simulador Unitree G1 / MuJoCo  
**Lenguaje:** Python

## Descripción

Implementación de un planificador de rutas para un robot Unitree G1 sobre una grilla. El algoritmo utiliza una estrategia GREEDY: en cada paso evalúa los movimientos vecinos posibles y elige el que presenta la menor distancia Manhattan al destino.

La solución contempla la validación de celdas transitables, obstáculos, zonas prohibidas y posiciones ya visitadas. Una vez calculada la ruta, el programa la traduce a instrucciones de movimiento considerando la orientación del robot y el tamaño de cada celda.

## Pruebas realizadas

- **Mapa 1 – Solución directa:** alcanza el destino en 8 movimientos.
- **Mapa 2 – Solución no óptima:** alcanza el destino en 20 movimientos, aunque existe una alternativa de 12 movimientos.
- **Mapa 3 – Bloqueo:** la estrategia queda bloqueada después de 12 movimientos, aunque existe otro camino posible.

Los escenarios muestran que GREEDY es simple y rápido, pero no garantiza encontrar la ruta óptima ni una solución cuando existe un camino alternativo, porque no retrocede sobre decisiones anteriores.

## Contenido del proyecto

- Código Python del planificador y la integración con el simulador.
- Mapas de prueba en formato JSON.
- Registros de las ejecuciones.
- Resultados generados por cada escenario.
- Archivos del entorno de simulación y recursos del robot Unitree G1.

## Archivos

- **[Código completo del proyecto (ZIP)](Planificador_Rutas_Unitree_G1.zip)** — subir aquí el ZIP preparado.
- **[Informe del proyecto (PDF)](Informe_Planificador_Rutas_Unitree_G1.pdf)** — subir aquí el informe renombrado.

## Tecnologías y conocimientos aplicados

Python, algoritmos GREEDY, heurística de distancia Manhattan, estructuras de datos, búsqueda en grillas, archivos JSON, planificación de rutas, simulación robótica, Unitree G1 y MuJoCo.

## Ejecución

El ZIP incluye los archivos de instrucciones y los lanzadores para Windows. Para reproducir la demostración se requiere configurar el entorno de simulación y sus dependencias, según las instrucciones incluidas en el proyecto.
