# Utilidades para cargar mapas, validar rutas y ejecutar el recorrido.
# Este módulo forma parte del entorno de apoyo del proyecto.

import json
import sys
from datetime import datetime
from pathlib import Path

_ENTORNO = Path(__file__).resolve().parent.parent / "entorno"
if str(_ENTORNO) not in sys.path:
    sys.path.insert(0, str(_ENTORNO))

from sim.grilla import cargar, validar_ruta
from sim.navegacion import describir, ejecutar, traducir

CARPETA_MAPAS = Path(__file__).resolve().parent / "mapas"
CARPETA_ENTREGA = Path(__file__).resolve().parent / "entrega"

DESTINO_ALCANZADO = "DESTINO_ALCANZADO"
BLOQUEADO = "BLOQUEADO"
LIMITE_DE_PASOS = "LIMITE_DE_PASOS"
SIN_SOLUCION = "SIN_SOLUCION"


def cargar_mapa(nombre):
    ruta = CARPETA_MAPAS / (nombre if nombre.endswith(".json") else nombre + ".json")
    mapa = cargar(str(ruta))
    mapa.archivo = ruta.name
    return mapa


def mapas_disponibles():
    return sorted(p.stem for p in CARPETA_MAPAS.glob("*.json"))


def mostrar_mapa(mapa, ruta=None):
    paso = {tuple(p): i for i, p in enumerate(ruta or [])}
    print(f"\n{mapa.nombre} ({mapa.filas}x{mapa.columnas})")
    print(f"inicio {tuple(mapa.inicio)} destino {tuple(mapa.destino)}")
    for f in range(mapa.filas):
        fila = []
        for c in range(mapa.columnas):
            valor = mapa.celda(f, c)
            if valor == 1:
                fila.append(" ## ")
            elif valor == 2:
                fila.append(" // ")
            elif (f, c) == tuple(mapa.inicio):
                fila.append("  I ")
            elif (f, c) == tuple(mapa.destino):
                fila.append("  D ")
            elif (f, c) in paso:
                fila.append(f"{paso[(f, c)]:>3} ")
            else:
                fila.append("  . ")
        print("   " + "".join(fila))
    print("I=inicio D=destino ##=obstáculo //=zona prohibida")


def recorrer(robot, mapa, ruta, mostrar=True):
    problemas = validar_ruta(mapa, ruta)
    if problemas:
        print("\nLA RUTA NO SE PUEDE EJECUTAR:")
        for problema in problemas:
            print(f" - {problema}")
        print("No se movió el robot.")
        return 0

    ordenes = traducir(
        mapa, ruta,
        velocidad=robot.perfil.velocidad_max,
        velocidad_giro=robot.perfil.velocidad_angular_max,
    )
    if mostrar:
        print(f"\n{len(ordenes)} órdenes:")
        print(describir(ordenes))
    return ejecutar(robot, ordenes, mostrar=mostrar)


def exportar_entrega(mapa, ruta, estado, alumno, algoritmo, nodos_explorados=0):
    CARPETA_ENTREGA.mkdir(exist_ok=True)
    seguro = "".join(ch if ch.isalnum() else "_" for ch in alumno.lower()).strip("_")
    archivo = CARPETA_ENTREGA / f"ruta_{seguro or 'sin_nombre'}.json"
    datos = {
        "alumno": alumno,
        "algoritmo": algoritmo,
        "mapa": mapa.nombre,
        "grilla_usada": getattr(mapa, "archivo", ""),
        "inicio": list(mapa.inicio),
        "destino": list(mapa.destino),
        "tamano_celda_metros": mapa.tamano_celda,
        "orientacion_inicial": mapa.orientacion_inicial,
        "ruta": [list(p) for p in ruta],
        "pasos": max(0, len(ruta) - 1),
        "estado": estado,
        "nodos_explorados": nodos_explorados,
        "generado": datetime.now().isoformat(timespec="seconds"),
    }
    with open(archivo, "w", encoding="utf-8") as salida:
        json.dump(datos, salida, indent=2, ensure_ascii=False)
    return archivo
