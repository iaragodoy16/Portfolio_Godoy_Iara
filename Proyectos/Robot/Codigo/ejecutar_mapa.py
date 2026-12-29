"""Ejecuta el planificador con el mapa indicado.

Uso: python ejecutar_mapa.py nivel1_directo
El simulador debe estar abierto previamente.
"""

import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
sys.path.insert(0, str(RAIZ / "mi_desarrollo"))

import mi_tp03
from recorrido import cargar_mapa
from sim.local import ClienteLocal


def reiniciar_posicion(mapa):
    cliente = ClienteLocal()
    try:
        cliente.Init()
        x, y = mapa.a_mundo(*mapa.inicio)
        cliente._pedir({
            "orden": "situar", "x": x, "y": y,
            "yaw": mapa.rumbo_inicial(),
        })
    except Exception:
        pass
    finally:
        try:
            cliente.Cerrar()
        except Exception:
            pass


if len(sys.argv) > 1:
    mi_tp03.MAPA = sys.argv[1]

reiniciar_posicion(cargar_mapa(mi_tp03.MAPA))
mi_tp03.main()
