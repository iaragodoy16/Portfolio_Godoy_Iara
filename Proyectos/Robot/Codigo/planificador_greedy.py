# Planificador de rutas con estrategia GREEDY
# Proyecto académico de Programación III - 2026
# Autores: Iara Godoy, Mateo Latigano y Andrés Lescano

from robot import Robot
from recorrido import (
    BLOQUEADO, DESTINO_ALCANZADO, LIMITE_DE_PASOS, SIN_SOLUCION,
    cargar_mapa, exportar_entrega, mostrar_mapa, recorrer,
)

ALUMNO = "Godoy Iara, Lescano Andres y Latigano Mateo"
MAPA = "nivel3_bloqueo"


def distancia_manhattan(posicion, destino):
    """Calcula la distancia Manhattan entre dos celdas."""
    fila, columna = posicion
    fila_destino, columna_destino = destino
    return abs(fila - fila_destino) + abs(columna - columna_destino)


def planificar_ruta(mapa):
    """Busca una ruta usando GREEDY y distancia Manhattan.

    En cada paso:
    1. Genera vecinos en orden arriba, derecha, abajo, izquierda.
    2. Descarta celdas fuera de la grilla, bloqueadas o visitadas.
    3. Elige el vecino con menor distancia Manhattan al destino.
    4. No retrocede sobre decisiones anteriores.

    Devuelve (ruta, estado). GREEDY no garantiza encontrar la ruta óptima
    ni encontrar una ruta aunque exista una alternativa.
    """
    posicion_actual = tuple(mapa.inicio)
    destino = tuple(mapa.destino)
    ruta = [posicion_actual]
    visitadas = {posicion_actual}
    prioridad = [(-1, 0), (0, 1), (1, 0), (0, -1)]

    while posicion_actual != destino:
        if len(ruta) - 1 >= mapa.maximo_pasos:
            return ruta, LIMITE_DE_PASOS

        candidatos = []
        for df, dc in prioridad:
            fila = posicion_actual[0] + df
            columna = posicion_actual[1] + dc
            candidato = (fila, columna)
            if mapa.es_transitable(fila, columna) and candidato not in visitadas:
                candidatos.append((distancia_manhattan(candidato, destino), candidato))

        if not candidatos:
            return ruta, BLOQUEADO

        mejor_distancia, mejor_candidato = candidatos[0]
        for distancia, candidato in candidatos[1:]:
            if distancia < mejor_distancia:
                mejor_distancia, mejor_candidato = distancia, candidato

        posicion_actual = mejor_candidato
        ruta.append(posicion_actual)
        visitadas.add(posicion_actual)

    return ruta, DESTINO_ALCANZADO


def main():
    mapa = cargar_mapa(MAPA)
    ruta, estado = planificar_ruta(mapa)
    mapa.ruta = ruta
    mostrar_mapa(mapa, ruta)
    print(f"Estado: {estado} ({max(0, len(ruta) - 1)} pasos)")

    if estado != DESTINO_ALCANZADO:
        print("No se llegó al destino; no se mueve el robot.")
    else:
        robot = Robot()
        robot.conectar()
        try:
            recorrer(robot, mapa, ruta)
        finally:
            robot.detenerse()
            robot.desconectar()

    exportar_entrega(mapa, ruta, estado, ALUMNO, "greedy")


if __name__ == "__main__":
    main()
