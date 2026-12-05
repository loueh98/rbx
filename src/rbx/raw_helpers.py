from collections import Counter


def raw_err(type: str, path: str, err: list[str]) -> None:
    print(error := f"{type} error: {path}")
    err.append(error)


def raw_stats(keys: list[str], stats: Counter) -> None:
    for key in keys:
        stats[key] += 1


def log_constructor(
    log: dict[str, dict[str, dict[str, dict[str, dict[str, list[str]]]]]],
    dict: dict[str, str],
    key: str,
    stats: Counter,
) -> None:
    if key == "country":
        log[dict["country"]] = {
            dict["label"]: {
                dict["album"]: {
                    dict["song_idx"]: {dict["song_name"]: [dict["file_ext"]]}
                }
            }
        }
        raw_stats(["countries", "labels", "albums", "songs"], stats)
    elif key == "label":
        log[dict["country"]][dict["label"]] = {
            dict["album"]: {dict["song_idx"]: {dict["song_name"]: [dict["file_ext"]]}}
        }
        raw_stats(["labels", "albums", "songs"], stats)
    elif key == "album":
        log[dict["country"]][dict["label"]][dict["album"]] = {
            dict["song_idx"]: {dict["song_name"]: [dict["file_ext"]]}
        }
        raw_stats(["albums", "songs"], stats)
    elif key == "song":
        log[dict["country"]][dict["label"]][dict["album"]][dict["song_idx"]] = {
            dict["song_name"]: [dict["file_ext"]]
        }
        raw_stats(["songs"], stats)
    else:
        log[dict["country"]][dict["label"]][dict["album"]][dict["song_idx"]][
            dict["song_name"]
        ].append(dict["file_ext"])
