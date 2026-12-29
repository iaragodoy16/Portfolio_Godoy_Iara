# Planificador de rutas para robot Unitree G1

**Año:** 2026  
**Materia:** Programación III  
**Algoritmo:** GREEDY (búsqueda voraz)  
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

## Código fuente visible en GitHub

Los archivos principales del algoritmo ahora se pueden abrir y leer directamente en GitHub, sin descargar el ZIP:

- [Ver código fuente y mapas](Codigo/README.md)
- [Algoritmo GREEDY en Python](Codigo/planificador_greedy.py)
- [Módulo de recorrido y validación](Codigo/recorrido.py)
- [Adaptador del robot](Codigo/robot.py)
- [Mapas de prueba](Codigo/mapas/)

## Descargas complementarias

- [Descargar paquete completo con el entorno de simulación y recursos 3D (ZIP)](Planificador_Rutas_Unitree_G1.zip)
- [Consultar informe del proyecto (PDF)](Informe_Planificador_Rutas_Unitree_G1.pdf)

## Tecnologías y conocimientos aplicados

Python, algoritmos GREEDY, heurística de distancia Manhattan, estructuras de datos, búsqueda en grillas, archivos JSON, planificación de rutas, simulación robótica, Unitree G1 y MuJoCo.

## Ejecución

El ZIP incluye el código, los mapas de prueba, los archivos de configuración y las instrucciones para ejecutar el proyecto. Para reproducir la demostración se requiere configurar el entorno de simulación y sus dependencias, según las instrucciones incluidas en el paquete.
