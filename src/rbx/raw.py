import json
import os
import time

stats = {
    "mp3": 0,
    "wav": 0,
    "countries": 0,
    "labels": 0,
    "albums": 0,
    "songs": 0,
    "deleted": 0,
}

log = {}
err = []


def raw_err(type, path):
    print(error := f"{type} error: {path}")
    err.append(error)


def raw_stats(keys):
    for key in keys:
        stats[key] += 1


def raw_logger(data_path):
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
                raw_err("path", path_seg)
                continue

            country, label, album, _, file = path_seg

            if len(file_seg := file.rsplit(".", 1)) != 2:
                raw_err("file", path_seg)
                continue

            file_name, file_ext = file_seg

            if (file_ext := file_ext.lower()) not in ("mp3", "wav"):
                raw_err("ext", path_seg)
                continue

            stats[file_ext] += 1

            if len(song_seg := file_name.split(" ", 1)) != 2:
                song_idx = song_seg[0]
                song_name = song_seg[0]
            else:
                song_idx, song_name = song_seg

            work = False
            if country not in log:
                log[country] = {label: {album: {song_idx: {song_name: [file_ext]}}}}
                raw_stats(["countries", "labels", "albums", "songs"])
                work = True
            elif label not in log[country]:
                log[country][label] = {album: {song_idx: {song_name: [file_ext]}}}
                raw_stats(["labels", "albums", "songs"])
                work = True
            elif album not in log[country][label]:
                log[country][label][album] = {song_idx: {song_name: [file_ext]}}
                raw_stats(["albums", "songs"])
                work = True
            elif song_idx not in log[country][label][album]:
                log[country][label][album][song_idx] = {song_name: [file_ext]}
                raw_stats(["songs"])
                work = True
            else:
                log[country][label][album][song_idx][song_name].append(file_ext)
                work = True

            if not work:
                raw_err("unknown", path_seg)

    data_path.mkdir(parents=True, exist_ok=True)

    with open(data_path / "raw.log.json", "w", encoding="utf-8") as f:
        json.dump(log, f, indent=4)

    with open(data_path / "raw.stats.json", "w", encoding="utf-8") as f:
        json.dump(stats, f, indent=4)

    with open(data_path / "raw.err.json", "w", encoding="utf-8") as f:
        json.dump(err, f, indent=4)

    print(f"> Raw Logger: {time.perf_counter() - start:.6f} seconds.")

    return 0
