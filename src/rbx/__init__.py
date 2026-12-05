import sys
import time
from pathlib import Path

from rbx.raw import raw_logger

DATA_PATH = Path(__file__).resolve().parents[2] / "data"


def main() -> None:

    start = time.perf_counter()

    if (res := raw_logger(DATA_PATH)) != 0:
        print(f">Raw Logger: {res}")

    sys.exit(f"> All: {time.perf_counter() - start:.6f} seconds.")
