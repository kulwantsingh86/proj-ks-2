"""Write a stand-in <episode>.up.audio.json (no sound) so every episode compiles while one is rendered.

Usage: python scripts/placeholder_audio.py voice/ep04.up.json
Each line gets 4 s per sentence; the real file is written by voice/tts.py.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
dur, cues = {}, {}
for line in spec["lines"]:
    n = len([p for p in re.split(r"(?<=[।?!.])\s+", line["text"].strip()) if p])
    dur[line["id"]] = 4.0 * n
    cues[line["id"]] = [round(0.1 + 4.0 * i, 3) for i in range(n)]
meta = {"voice": "placeholder", "dir": f"audio/{spec['episode']}/{spec['lang']}", "durations": dur, "cues": cues}
out = ROOT / "src" / "episodes" / f"{spec['episode']}.{spec['lang']}.audio.json"
out.write_text(json.dumps(meta, indent=2), encoding="utf-8")
print("placeholder", out.name)
