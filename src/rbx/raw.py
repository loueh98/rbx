import json
import os
import time
from pathlib import Path

from rbx.raw_helpers import log_constructor, raw_err

stats: dict[str, int] = {
    "mp3": 0,
    "wav": 0,
    "countries": 0,
    "labels": 0,
    "albums": 0,
    "songs": 0,
    "deleted": 0,
}

"""
country: {
  label: {
    album: {
      song_idx: {
        song_name: [...song_ext]
      }
    }
  }
}
"""
log: dict[str, dict[str, dict[str, dict[str, dict[str, list[str]]]]]] = {}

err: list[str] = []


def raw_logger(data_path: Path) -> int | str:
    if not (dir := os.getenv("RBX_DIR")):
        return "RBX directory not set"

    start = time.perf_counter()

    for dirpath, _, filenames in os.walk(dir):
        for filename in filenames:
            in_path = os.path.join(dirpath, filename)

            if filename == ".DS_Store":
                os.remove(in_path)
                stats["deleted"] += 1
                continue

            if len(path_seg := in_path.strip().removeprefix(dir).split("/")) != 5:
                raw_err("path", in_path, err)
                continue

            country, label, album, _, file = path_seg

            if len(file_seg := file.rsplit(".", 1)) != 2:
                raw_err("file", in_path, err)
                continue

            file_name, file_ext = file_seg

            if (file_ext := file_ext.lower()) not in ("mp3", "wav"):
                raw_err("ext", in_path, err)
                continue

            stats[file_ext] += 1

            if len(song_seg := file_name.split(" ", 1)) != 2:
                song_idx = song_seg[0]
                song_name = song_seg[0]
            else:
                song_idx, song_name = song_seg

            curr: dict[str, str] = {
                "country": country,
                "label": label,
                "album": album,
                "song_idx": song_idx,
                "song_name": song_name,
                "file_ext": file_ext,
            }

            if country not in log:
                log_constructor(log, curr, "country", stats)
            elif label not in log[country]:
                log_constructor(log, curr, "label", stats)
            elif album not in log[country][label]:
                log_constructor(log, curr, "album", stats)
            elif song_idx not in log[country][label][album]:
                log_constructor(log, curr, "song", stats)
            else:
                log_constructor(log, curr, _, stats)

    data_path.mkdir(parents=True, exist_ok=True)

    with open(data_path / "raw.log.json", "w", encoding="utf-8") as f:
        json.dump(log, f, indent=4)

    with open(data_path / "raw.stats.json", "w", encoding="utf-8") as f:
        json.dump(stats, f, indent=4)

    with open(data_path / "raw.err.json", "w", encoding="utf-8") as f:
        json.dump(err, f, indent=4)

    print(f"> Raw Logger: {time.perf_counter() - start:.6f} seconds.")

    return 0
