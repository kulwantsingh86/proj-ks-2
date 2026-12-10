"""Make an upload copy under ~3.5 MB (two-pass H.264 + 64 kbps AAC), same size and frame rate.

Usage: python scripts/small_copy.py in.mp4 out.mp4
"""
import subprocess, sys

src, dst = sys.argv[1], sys.argv[2]
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]).decode())
vb = max(150, min(300, int(3.45e6 * 8 / dur / 1000 - 64)))
common = ["-c:v", "libx264", "-preset", "veryfast", "-b:v", f"{vb}k", "-passlogfile", "/tmp/p2"]
subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", src, *common, "-pass", "1", "-an", "-f", "null", "/dev/null"])
subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", src, *common, "-maxrate", f"{vb*2}k", "-bufsize", f"{vb*4}k", "-pass", "2", "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", dst])
print(dst, vb, "kbps")
