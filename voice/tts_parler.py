"""Voiceover with AI4Bharat Indic Parler-TTS (Apache-2.0) for languages the free Edge voices lack
(Odia, Assamese, Manipuri). Runs on CPU on GitHub Actions; HF_TOKEN comes from the repo secret.
Copied from tts_pa.py; the language comes from the script file.

Run with the dedicated env (Python 3.11):
  voice/.venv-pa/Scripts/python.exe voice/tts_pa.py voice/ep01.pa.json [--speaker Gurpreet]
  voice/.venv-pa/Scripts/python.exe voice/tts_pa.py --samples      # male + female test clips

Writes public/audio/<episode>/pa/<id>.wav and src/episodes/<episode>.pa.audio.json
(same format as tts.py: durations + sentence start cues, in seconds).
Needs HF_TOKEN in videos/.env (model is gated on Hugging Face; accept its terms first).
"""
import argparse, json, os, pathlib, re, time

import numpy as np
import soundfile as sf
import torch
from dotenv import load_dotenv
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODEL = "ai4bharat/indic-parler-tts"
SPEAKERS = {"Gurpreet": "male", "Divjot": "female", "Manas": "male", "Debjani": "female", "Amit": "male", "Sita": "female", "Ranjit": "male", "Laishram": "male"}
DEFAULT = {"pa": "Gurpreet", "od": "Manas", "as": "Amit", "mn": "Ranjit"}
GAP = 0.25  # seconds of silence between sentences


def describe(speaker: str) -> str:
    return (
        f"{speaker} speaks in a clear, warm and confident tone at a moderate pace, "
        "like a friendly news presenter. Very clear audio, close recording, no background noise."
    )


def sentences(text: str):
    parts = re.split(r"(?<=[।?!.])\s+", text.strip())
    return [p for p in parts if p]


class Voice:
    def __init__(self):
        load_dotenv(ROOT / ".env")
        tok = os.environ.get("HF_TOKEN")
        torch.set_num_threads(os.cpu_count() or 4)
        t = time.time()
        self.model = ParlerTTSForConditionalGeneration.from_pretrained(MODEL, token=tok, low_cpu_mem_usage=True).eval()
        self.tok = AutoTokenizer.from_pretrained(MODEL, token=tok)
        self.desc_tok = AutoTokenizer.from_pretrained(self.model.config.text_encoder._name_or_path)
        self.sr = self.model.config.sampling_rate
        print(f"model loaded in {time.time() - t:.0f}s")

    @torch.inference_mode()
    def say(self, text: str, speaker: str, seed: int = 7) -> np.ndarray:
        torch.manual_seed(seed)
        d = self.desc_tok(describe(speaker), return_tensors="pt")
        p = self.tok(text, return_tensors="pt")
        audio = self.model.generate(
            input_ids=d.input_ids,
            attention_mask=d.attention_mask,
            prompt_input_ids=p.input_ids,
            prompt_attention_mask=p.attention_mask,
        )
        return audio.cpu().numpy().squeeze()

    def line(self, text: str, speaker: str):
        """Generate sentence by sentence (better quality) and return audio + sentence start times."""
        chunks, starts, pos = [], [], 0.0
        silence = np.zeros(int(self.sr * GAP), dtype=np.float32)
        for i, s in enumerate(sentences(text)):
            a = self.say(s, speaker).astype(np.float32)
            starts.append(round(pos + (GAP if i else 0.0), 3))
            if i:
                chunks.append(silence)
                pos += GAP
            chunks.append(a)
            pos += len(a) / self.sr
        audio = np.concatenate(chunks)
        peak = float(np.max(np.abs(audio))) or 1.0
        return audio / peak * 0.9, starts


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script", nargs="?")
    ap.add_argument("--speaker", choices=list(SPEAKERS))
    ap.add_argument("--samples", action="store_true")
    a = ap.parse_args()
    v = Voice()

    if a.samples:
        text = "ਤੁਹਾਡੀ ਜ਼ਮੀਨ ਦਾ ਪੂਰਾ ਰਿਕਾਰਡ ਆਖ਼ਿਰ ਕਿਸ ਕੋਲ ਹੁੰਦਾ ਹੈ? ਮਿਲੋ ਪਟਵਾਰੀ ਨੂੰ — ਤੁਹਾਡੇ ਪਿੰਡ ਦੀ ਜ਼ਮੀਨ ਦੇ ਰਿਕਾਰਡ-ਕੀਪਰ।"
        out = ROOT / "out" / "voice-samples"
        out.mkdir(parents=True, exist_ok=True)
        for spk, gender in SPEAKERS.items():
            t = time.time()
            audio, _ = v.line(text, spk)
            f = out / f"punjabi-{spk.lower()}-{gender}.wav"
            sf.write(f, audio, v.sr)
            print(f"{f.name}: {len(audio) / v.sr:.1f}s audio in {time.time() - t:.0f}s")
        return

    spec = json.loads(pathlib.Path(a.script).read_text(encoding="utf-8"))
    ep, lang = spec["episode"], spec["lang"]
    a.speaker = a.speaker or DEFAULT.get(lang, "Gurpreet")
    out = ROOT / "public" / "audio" / ep / lang
    out.mkdir(parents=True, exist_ok=True)
    durations, cues = {}, {}
    for line in spec["lines"]:
        t = time.time()
        audio, starts = v.line(line["text"], a.speaker)
        sf.write(out / f"{line['id']}.wav", audio, v.sr)
        durations[line["id"]] = round(len(audio) / v.sr, 3)
        cues[line["id"]] = starts
        print(f"{line['id']:8s} {durations[line['id']]:6.2f}s  ({time.time() - t:.0f}s)")
    meta = {"voice": f"indic-parler-tts:{a.speaker}", "dir": f"audio/{ep}/{lang}", "ext": "wav", "durations": durations, "cues": cues}
    (ROOT / "src" / "episodes" / f"{ep}.{lang}.audio.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    print("total", round(sum(durations.values()), 2), "s")


if __name__ == "__main__":
    main()
