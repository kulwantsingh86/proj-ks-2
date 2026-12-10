"""Make a compressed copy (two-pass H.264 + AAC), same size and frame rate.

Usage: python scripts/small_copy.py in.mp4 out.mp4 [target_MB]
  target 3.45 (default): browser-upload copy (Claude in Chrome uploads at most ~3.8 MB per file)
  target 9.5:            the normal upload copy kept in out/upload/UP (under 10 MB)
"""
import subprocess, sys

src, dst = sys.argv[1], sys.argv[2]
target_mb = float(sys.argv[3]) if len(sys.argv) > 3 else 3.45
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]).decode())
ab = 64 if target_mb < 5 else 96
vmax = 300 if target_mb < 5 else 1500
vb = max(150, min(vmax, int(target_mb * 1e6 * 8 / dur / 1000 - ab)))
log = "/tmp/p2-" + str(abs(hash(dst)))
common = ["-c:v", "libx264", "-preset", "veryfast", "-b:v", f"{vb}k", "-passlogfile", log]
subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", src, *common, "-pass", "1", "-an", "-f", "null", "/dev/null"])
subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", src, *common, "-maxrate", f"{vb*2}k", "-bufsize", f"{vb*4}k", "-pass", "2", "-c:a", "aac", "-b:a", f"{ab}k", "-movflags", "+faststart", dst])
print(dst, vb, "kbps")
