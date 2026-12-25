"""One machine's share of a job: takes its pieces from the job's draft release, draws them, puts the results back."""
import concurrent.futures as cf, json, os, subprocess, sys, tarfile, time, io, urllib.request
rel, k = sys.argv[1], int(sys.argv[2]); T = os.environ["GH_TOKEN"]; API = f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}"
def call(u, data=None, accept="application/vnd.github+json"):
    for q in range(4):
        try:
            h = {"Authorization": "Bearer " + T, "Accept": accept, "User-Agent": "job"}
            if data is not None: h["Content-Type"] = "application/octet-stream"
            return urllib.request.urlopen(urllib.request.Request(u, data=data, headers=h), timeout=300).read()
        except Exception:
            if q == 3: raise
            time.sleep(3 * q + 2)
r = json.loads(call(f"{API}/releases/{rel}")); up = r["upload_url"].split("{")[0]; mine = []
for p in range(1, 6):
    a = json.loads(call(f"{API}/releases/{rel}/assets?per_page=100&page={p}")); mine += [x for x in a if x["name"].startswith(f"p_{k:02d}_")]
    if len(a) < 100: break
def one(x):
    n = x["name"][:-4]; os.makedirs(f"in/{n}", exist_ok=True); tarfile.open(fileobj=io.BytesIO(call(x["url"], accept="application/octet-stream"))).extractall(f"in/{n}")
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(one, mine))
names = sorted(x["name"][:-4] for x in mine)
def work(n):
    subprocess.run([sys.executable, "worker.py", "in", "out", "0", "0", n], check=True); call(f"{up}?name=r_{n[2:]}.mp4", open(f"out/{n}.mp4", "rb").read())
with cf.ThreadPoolExecutor(max(1, os.cpu_count() // 2)) as ex: list(ex.map(work, names))
