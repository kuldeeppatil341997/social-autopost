"""Trims, speeds up and joins the line clips into public/<id>.wav and writes videos/<id>/timings.json.

Pace varies per reel so the channel doesn't sound identical every day: post.json "pace" = slow | normal | fast | punchy,
or left out to pick one from the reel id (stable for that reel). A short beat follows the hook line."""
import json, os, subprocess, sys, zlib
v = sys.argv[1]
n = len(json.load(open(f"videos/{v}/script.json")))
PACES = {  # atempo, gap between lines (s), extra pause after the hook (s)
    "slow": (1.02, 0.36, 0.35), "normal": (1.07, 0.30, 0.25), "fast": (1.11, 0.22, 0.2), "punchy": (1.09, 0.18, 0.45)}
meta = json.load(open(f"videos/{v}/post.json")) if os.path.exists(f"videos/{v}/post.json") else {}
pace = meta.get("pace") or list(PACES)[zlib.crc32(v.encode()) % len(PACES)]
TEMPO, GAP, HOOK_BEAT = PACES.get(pace, PACES["normal"])
GAP = float(os.environ.get("GAP", GAP))
print(v, "pace", pace, TEMPO, GAP, HOOK_BEAT)
t = float(os.environ.get("START", "0.05"))
T, parts = [], []
for i in range(n):
    o = f"build/tts/{v}/p{i:02d}.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"build/tts/{v}/l{i:02d}.wav", "-af",
                    f"silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={TEMPO},aresample=44100",
                    "-ac", "1", o], check=True)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", o]))
    T.append({"s": round(t, 3), "e": round(t + d, 3)}); parts.append((o, t)); t += d + GAP + (HOOK_BEAT if i == 0 else 0)
ins = sum([["-i", o] for o, _ in parts], [])
flt = "".join(f"[{k}]adelay={int(s*1000)}|{int(s*1000)}[d{k}];" for k, (_, s) in enumerate(parts)) + \
      "".join(f"[d{k}]" for k in range(len(parts))) + \
      f"amix=inputs={len(parts)}:normalize=0,apad=whole_dur={t+3.5:.2f},loudnorm=I=-16:TP=-1.5[o]"
os.makedirs("public", exist_ok=True)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *ins, "-filter_complex", flt, "-map", "[o]", "-ar", "44100", "-ac", "1", f"public/{v}.wav"], check=True)
json.dump(T, open(f"videos/{v}/timings.json", "w"))
print(v, "voice", round(t, 1), "s")
