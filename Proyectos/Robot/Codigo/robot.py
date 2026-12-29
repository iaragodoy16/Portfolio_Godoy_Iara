"""Adaptador para conectar el planificador con el simulador Unitree."""

import sys
from pathlib import Path

_ENTORNO = Path(__file__).resolve().parent.parent / "entorno"
if str(_ENTORNO) not in sys.path:
    sys.path.insert(0, str(_ENTORNO))

from sim.robot import EstadoRobot, NoHaySimulador, Robot
from sim.safety import ErrorDeSeguridad

__all__ = ["Robot", "EstadoRobot", "ErrorDeSeguridad", "NoHaySimulador"]
