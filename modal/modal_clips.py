# My Patwari — hero clips on Modal (Wan 2.2 TI2V-5B, Apache-2.0).
# Run from GitHub Actions:  modal run modal/modal_clips.py --jobs hist/clipjobs/<file>.json
# Job file: {"episode": "ep4", "clips": [{"src": "hist/clipjobs/ep4/x.jpg", "name": "anim_x", "prompt": "...", "seed": 7}]}
# Clips come back to the runner as bytes and are saved in ./clips_out; nothing is kept on Modal except the model cache.
import json, os, pathlib, time
import modal

app = modal.App("mp-heroclips")
cache = modal.Volume.from_name("mp-hf-cache", create_if_missing=True)
image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg")
    .pip_install("torch==2.5.1", "torchvision==0.20.1", index_url="https://download.pytorch.org/whl/cu124")
    .pip_install("diffusers>=0.35.0", "transformers>=4.51", "accelerate", "ftfy", "sentencepiece",
                 "imageio", "imageio-ffmpeg", "pillow", "huggingface_hub[hf_transfer]")
    .env({"HF_HOME": "/cache/hf", "HF_HUB_ENABLE_HF_TRANSFER": "1"})
)
MID = "Wan-AI/Wan2.2-TI2V-5B-Diffusers"
NEG = ("static, frozen, blurry, low quality, distorted anatomy, extra fingers, extra legs, extra limbs, deformed, "
       "morphing, modern objects, wristwatch, ceiling fan, text, watermark, subtitles")


@app.cls(gpu=os.environ.get("MP_GPU", "L4"), image=image, volumes={"/cache": cache}, timeout=3600, memory=32768, scaledown_window=60, max_containers=1)
class Wan:
    @modal.enter()
    def load(self):
        import torch
        from diffusers import AutoencoderKLWan, WanImageToVideoPipeline
        vae = AutoencoderKLWan.from_pretrained(MID, subfolder="vae", torch_dtype=torch.float32)
        self.pipe = WanImageToVideoPipeline.from_pretrained(MID, vae=vae, torch_dtype=torch.bfloat16)
        if torch.cuda.get_device_properties(0).total_memory < 40e9:  # L4 / A10G (24 GB): keep idle parts in RAM
            self.pipe.enable_model_cpu_offload()
            try: self.pipe.vae.enable_tiling()
            except Exception: pass
        else:
            self.pipe.to("cuda")
        cache.commit()

    @modal.method()
    def clip(self, img_bytes: bytes, prompt: str, w: int, h: int, nf: int, steps: int, seed: int) -> bytes:
        import io, tempfile, torch
        from PIL import Image
        from diffusers.utils import export_to_video
        im = Image.open(io.BytesIO(img_bytes)).convert("RGB")
        iw, ih = im.size
        if iw / ih > w / h:
            cw = int(ih * w / h); im = im.crop(((iw - cw) // 2, 0, (iw - cw) // 2 + cw, ih))
        else:
            ch = int(iw * h / w); im = im.crop((0, (ih - ch) // 2, iw, (ih - ch) // 2 + ch))
        im = im.resize((w, h), Image.LANCZOS)
        t = time.time()
        frames = self.pipe(image=im, prompt=prompt, negative_prompt=NEG, height=h, width=w, num_frames=nf,
                           num_inference_steps=steps, guidance_scale=5.0,
                           generator=torch.Generator("cuda").manual_seed(seed)).frames[0]
        p = tempfile.mktemp(suffix=".mp4")
        export_to_video(frames, p, fps=24)
        print(f"clip {w}x{h} {nf}f {steps}st in {time.time() - t:.0f}s", flush=True)
        data = open(p, "rb").read(); os.remove(p)
        return data


@app.local_entrypoint()
def main(jobs: str, w: int = 1280, h: int = 704, nf: int = 121, steps: int = 30):
    job = json.load(open(jobs))
    out = pathlib.Path("clips_out"); out.mkdir(exist_ok=True)
    todo = [c for c in job["clips"] if not (out / f"{c['name']}.mp4").exists()]
    args = [(open(c["src"], "rb").read(), c["prompt"], c.get("w", w), c.get("h", h), c.get("nf", nf),
             c.get("steps", steps), c.get("seed", 7)) for c in todo]
    for c, data in zip(todo, Wan().clip.starmap(args, order_outputs=True)):
        (out / f"{c['name']}.mp4").write_bytes(data)
        print("saved", c["name"], len(data), "bytes", flush=True)
