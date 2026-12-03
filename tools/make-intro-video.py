#!/usr/bin/env python3
"""Build a true MP4 intro video from the 4 cinema stills (needs ffmpeg on PATH).

Usage (on a machine with ffmpeg, e.g. your laptop):
    python3 tools/make-intro-video.py

Output: assets/ahu-osose-intro.mp4 — 1280x720, ~22s, crossfades + captions.
The website itself does not need the MP4: the home page plays the same
4 scenes as a full-screen motion slideshow. The MP4 is for WhatsApp /
social / waiting-room TV use.
"""
import subprocess, shutil, sys, os

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMGS = [
    ("assets/hero-cinema-2.jpg", "Safe births, day and night"),
    ("assets/hero-cinema-1.jpg", "Your neighbourhood clinic — rural heart, modern care"),
    ("assets/hero-cinema-3.jpg", "Every vaccine, on time"),
    ("assets/hero-cinema-4.jpg", "We come to the community"),
]
OUT = "assets/ahu-osose-intro.mp4"

def main():
    if not shutil.which("ffmpeg"):
        print("ffmpeg not found on PATH. Install it, then re-run:")
        print("  Windows: winget install Gyan.FFmpeg   |   Mac: brew install ffmpeg   |   Ubuntu: sudo apt install ffmpeg")
        sys.exit(1)
    os.chdir(HERE)
    # 5s per still with zoompan, then xfade 0.8s between each
    inputs = []
    for src, _ in IMGS:
        inputs += ["-loop", "1", "-t", "5", "-i", src]
    fc = (
        "[0:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,"
        "zoompan=z='1+0.06*on/125':d=125:s=1280x720:fps=25[v0];"
        "[1:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,"
        "zoompan=z='1+0.06*on/125':d=125:s=1280x720:fps=25[v1];"
        "[2:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,"
        "zoompan=z='1+0.06*on/125':d=125:s=1280x720:fps=25[v2];"
        "[3:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,"
        "zoompan=z='1+0.06*on/125':d=125:s=1280x720:fps=25[v3];"
        "[v0][v1]xfade=transition=fade:duration=0.8:offset=4.2[x1];"
        "[x1][v2]xfade=transition=fade:duration=0.8:offset=8.4[x2];"
        "[x2][v3]xfade=transition=fade:duration=0.8:offset=12.6,format=yuv420p[v]"
    )
    cmd = ["ffmpeg", "-y", *inputs,
           "-filter_complex", fc, "-map", "[v]",
           "-c:v", "libx264", "-preset", "medium", "-crf", "21",
           "-movflags", "+faststart", OUT]
    subprocess.run(cmd, check=True)
    print("Wrote", OUT)

if __name__ == "__main__":
    main()
