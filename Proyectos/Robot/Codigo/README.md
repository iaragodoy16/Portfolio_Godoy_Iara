# Código fuente — Planificador GREEDY

Esta carpeta permite consultar directamente en GitHub los archivos principales del planificador.

## Archivos principales

- `planificador_greedy.py`: implementación del algoritmo GREEDY y función de distancia Manhattan.
- `recorrido.py`: carga de mapas, validación de rutas, ejecución y exportación de resultados.
- `robot.py`: adaptador para conectar el programa con el simulador.
- `ejecutar_mapa.py`: lanzador para ejecutar el proyecto con un mapa determinado.
- `mapas/`: escenarios JSON utilizados en las pruebas.

## Cómo funciona el algoritmo

En cada iteración se evalúan las celdas vecinas transitables y no visitadas. Se selecciona la que minimiza la distancia Manhattan al destino. El orden de desempate es arriba, derecha, abajo e izquierda. El algoritmo no retrocede sobre decisiones anteriores, por lo que puede encontrar rutas no óptimas o quedar bloqueado aunque exista otro camino.

## Proyecto completo

El ZIP ubicado en la carpeta principal de Robot conserva el entorno de simulación y los recursos necesarios para reproducir el proyecto completo. Estos archivos se mantienen como paquete descargable porque incluyen recursos de simulación y modelos 3D de gran tamaño.
