"""Draws this machine's share of the pieces. A piece is a folder with index.html and piece.json {"s0", "s1", "frames"}; the result is <piece>.mp4."""
import concurrent.futures as cf, json, os, subprocess, sys, time
src, out, k, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(out, exist_ok=True)
HF = os.path.expanduser("~/hf/node_modules/.bin/hyperframes"); os.environ["HYPERFRAMES_NO_TELEMETRY"] = "1"
mine = [p for p in sorted(os.listdir(src)) if os.path.exists(f"{src}/{p}/piece.json")]
mine = [sys.argv[5]] if len(sys.argv) > 5 else [p for i, p in enumerate(mine) if n == 0 or i % n == k]; t0 = time.time()
def one(p):
    j = json.load(open(f"{src}/{p}/piece.json")); o = f"{out}/{p}.mp4"; t = time.time(); last = ""
    for _ in range(2):
        r = subprocess.run([HF, "render", f"{src}/{p}", "-q", "draft", "--crf", "20", "-w", "1", "--start", f"{j['s0']:.4f}", "--end", f"{j['s1']:.4f}", "-o", o, "--no-browser-gpu"], capture_output=True, text=True, timeout=600)
        got = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", o], capture_output=True, text=True).stdout.strip().strip(",")
        if r.returncode == 0 and got == str(j["frames"]): print(f"{p}: {j['frames']} frames in {time.time() - t:.0f}s", flush=True); return
        last = (r.stdout + r.stderr)[-500:] + f" frames {got}, wanted {j['frames']}"
    raise SystemExit(f"{p} failed: {last}")
with cf.ThreadPoolExecutor(max(1, os.cpu_count() // 2)) as ex: list(ex.map(one, mine))
print(f"machine {k}: {len(mine)} pieces in {time.time() - t0:.0f}s on {os.cpu_count()} processors")
