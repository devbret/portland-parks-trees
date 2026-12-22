from pathlib import Path

RADIUS_EARTH_M = 6378137.0

SCRIPT_DIR = Path(__file__).resolve().parent.parent
INPUT_CSV = SCRIPT_DIR / "Parks_Tree_Inventory.csv"
OUTPUT_GEOJSON = SCRIPT_DIR / "trees.geojson"
OUTPUT_ARRAY_JSON = SCRIPT_DIR / "trees.json"

X_FIELD = "X"
Y_FIELD = "Y"
ID_FIELD = "OBJECTID"