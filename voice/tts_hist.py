"""Voices for the history series (free Edge neural voices), one voice/pitch/rate per line.

Usage: python voice/tts_hist.py voice/hist/ep1pilot.json
Writes public/history/<episode>/<id>.mp3 and src/history/<episode>.audio.json
(durations in seconds + sentence start cues), same shape as voice/tts.py.
Narrator: hi-IN-MadhurNeural. Dramatised speakers use the same voice with a different pitch/rate.
"""
import asyncio, json, pathlib, sys
import edge_tts
from mutagen.mp3 import MP3

ROOT = pathlib.Path(__file__).resolve().parent.parent


async def main(path):
    spec = json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
    ep = spec["episode"]
    out = ROOT / "public" / "history" / ep
    out.mkdir(parents=True, exist_ok=True)
    durations, cues, speakers, texts = {}, {}, {}, {}
    for line in spec["lines"]:
        f = out / f"{line['id']}.mp3"
        voice = line.get("voice", "hi-IN-MadhurNeural")
        for attempt in range(6):
            comm = edge_tts.Communicate(line["text"], voice, rate=line.get("rate", "+0%"),
                                        pitch=line.get("pitch", "+0Hz"), boundary="SentenceBoundary")
            starts = []
            try:
                with open(f, "wb") as fh:
                    async for chunk in comm.stream():
                        if chunk["type"] == "audio":
                            fh.write(chunk["data"])
                        elif chunk["type"] == "SentenceBoundary":
                            starts.append(round(chunk["offset"] / 1e7, 3))
                break
            except edge_tts.exceptions.NoAudioReceived:
                if attempt == 5:
                    raise
                await asyncio.sleep(2 + attempt * 2)
        durations[line["id"]] = round(MP3(str(f)).info.length, 3)
        cues[line["id"]] = starts
        speakers[line["id"]] = line.get("speaker", "narrator")
        texts[line["id"]] = line["text"]
        print(f"{line['id']:8s} {durations[line['id']]:6.2f}s {starts}")
    meta = {"dir": f"history/{ep}", "durations": durations, "cues": cues, "speakers": speakers, "texts": texts}
    (ROOT / "src" / "history" / f"{ep}.audio.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")


asyncio.run(main(sys.argv[1]))
