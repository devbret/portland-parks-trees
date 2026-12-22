import math

from .config import RADIUS_EARTH_M


def mercator_to_lonlat(x: float, y: float) -> tuple[float, float]:
    lon = (x / RADIUS_EARTH_M) * (180.0 / math.pi)
    lat = (2.0 * math.atan(math.exp(y / RADIUS_EARTH_M)) - math.pi / 2.0) * (180.0 / math.pi)
    return lon, lat