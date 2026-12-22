import csv
from datetime import datetime
from pathlib import Path


def parse_date(value: str) -> str | None:
    if value is None:
        return None
    v = value.strip()
    if not v:
        return None

    for fmt in ("%Y/%m/%d %H:%M:%S%z", "%Y-%m-%d %H:%M:%S%z", "%Y/%m/%d", "%Y-%m-%d"):
        try:
            dt = datetime.strptime(v, fmt)
            return dt.isoformat()
        except ValueError:
            pass

    return v


def detect_dialect(path: Path) -> csv.Dialect:
    with path.open("r", newline="", encoding="utf-8-sig") as f:
        sample = f.read(8192)

    if sample.count("\t") > sample.count(","):
        return csv.excel_tab

    try:
        return csv.Sniffer().sniff(sample, delimiters=[",", "\t", ";", "|"])
    except csv.Error:
        return csv.excel_tab