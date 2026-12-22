from .config import INPUT_CSV, OUTPUT_ARRAY_JSON, OUTPUT_GEOJSON
from .convert import convert_csv_to_geojson


def main():
    convert_csv_to_geojson(INPUT_CSV, OUTPUT_GEOJSON, OUTPUT_ARRAY_JSON)
    print(f"Input: {INPUT_CSV}")
    print(f"Output: {OUTPUT_GEOJSON}")
    if OUTPUT_ARRAY_JSON is not None:
        print(f"Output: {OUTPUT_ARRAY_JSON}")


if __name__ == "__main__":
    main()