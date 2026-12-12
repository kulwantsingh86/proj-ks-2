"""Generate voiceover lines with free Edge neural voices.

Usage: python voice/tts.py voice/ep01.hi.json [--voice hi-IN-MadhurNeural] [--rate +0%]
Writes public/audio/<episode>/<lang>/<id>.mp3 and src/episodes/<episode>.<lang>.audio.json
(durations in seconds) so the video can time each scene to its line.
"""
import argparse, asyncio, json, pathlib
import edge_tts
from mutagen.mp3 import MP3

VOICES = {"hi": "hi-IN-MadhurNeural", "hr": "hi-IN-MadhurNeural", "up": "hi-IN-MadhurNeural", "br": "hi-IN-MadhurNeural", "rj": "hi-IN-MadhurNeural", "hp": "hi-IN-MadhurNeural", "uk": "hi-IN-MadhurNeural", "mp": "hi-IN-MadhurNeural", "gj": "gu-IN-NiranjanNeural", "mh": "mr-IN-ManoharNeural", "ka": "kn-IN-GaganNeural", "tn": "ta-IN-ValluvarNeural", "ap": "te-IN-MohanNeural", "ts": "te-IN-MohanNeural", "wb": "bn-IN-BashkarNeural", "kl": "ml-IN-MidhunNeural", "jh": "hi-IN-MadhurNeural", "cg": "hi-IN-MadhurNeural", "ga": "en-IN-PrabhatNeural", "tr": "bn-IN-BashkarNeural", "od": "parler", "as": "parler", "mi": "en-IN-PrabhatNeural", "sk": "ne-NP-SagarNeural", "ar": "en-IN-PrabhatNeural", "mg": "en-IN-PrabhatNeural", "mz": "en-IN-PrabhatNeural", "nl": "en-IN-PrabhatNeural", "ut": "hi-IN-MadhurNeural", "qz": "hi-IN-MadhurNeural", "qu": "hi-IN-MadhurNeural", "qb": "hi-IN-MadhurNeural", "qh": "hi-IN-MadhurNeural", "qm": "hi-IN-MadhurNeural", "en": "en-IN-NeerjaNeural"}
ROOT = pathlib.Path(__file__).resolve().parent.parent

RETRY_ERRORS = tuple(e for e in (getattr(edge_tts.exceptions, 'NoAudioReceived', None),
                                  getattr(edge_tts.exceptions, 'ConnectionClosedBeforeAudio', None), OSError) if e)


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--voice")
    ap.add_argument("--rate", default="+10%")
    a = ap.parse_args()
    spec = json.loads(pathlib.Path(a.script).read_text(encoding="utf-8"))
    ep, lang = spec["episode"], spec["lang"]
    voice = a.voice or VOICES[lang]
    out = ROOT / "public" / "audio" / ep / lang
    out.mkdir(parents=True, exist_ok=True)
    durations, cues = {}, {}
    for line in spec["lines"]:
        f = out / f"{line['id']}.mp3"
        # The free Edge service sometimes returns no audio; retry a few times.
        for attempt in range(8):
            comm = edge_tts.Communicate(line["text"], voice, rate=a.rate, boundary="SentenceBoundary")
            starts = []
            try:
                with open(f, "wb") as fh:
                    async for chunk in comm.stream():
                        if chunk["type"] == "audio":
                            fh.write(chunk["data"])
                        elif chunk["type"] == "SentenceBoundary":
                            starts.append(round(chunk["offset"] / 1e7, 3))
                break
            except RETRY_ERRORS as e:
                # Also covers the service closing the connection (rate limit when many jobs run at once).
                if attempt == 7:
                    raise
                print(f"retry {line['id']} after {type(e).__name__}")
                await asyncio.sleep(5 + attempt * 10)
        durations[line["id"]] = round(MP3(str(f)).info.length, 3)
        cues[line["id"]] = starts
        print(f"{line['id']:8s} {durations[line['id']]:6.2f}s")
    meta = {"voice": voice, "dir": f"audio/{ep}/{lang}", "durations": durations, "cues": cues}
    (ROOT / "src" / "episodes" / f"{ep}.{lang}.audio.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    print("total", round(sum(durations.values()), 2), "s")

asyncio.run(main())
