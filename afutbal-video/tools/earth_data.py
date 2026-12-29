"""python3 tools/earth_data.py [place ...]   Satellite textures for the space-to-city flight, saved in out/earth/.
near_<place>.npz: Sentinel-2 at 10 m, about 32 km square. mid_<place>.npz: the 2020 cloud-free Sentinel-2 mosaic at about 200 m.
Both are Copernicus data on AWS open data. Credit: "Contains modified Copernicus Sentinel data". The globe itself (land.jpg, cloud8.jpg) is
NASA Blue Marble from Wikimedia Commons ("Land shallow topo 2048.jpg" and "Land ocean ice cloud hires.jpg", 3840 px wide)."""
import sys, re, json, os, urllib.request, numpy as np, cv2, rasterio
from concurrent.futures import ThreadPoolExecutor
from rasterio.vrt import WarpedVRT
from rasterio.enums import Resampling
from rasterio.transform import from_origin
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", GDAL_HTTP_MULTIPLEX="YES", GDAL_HTTP_MAX_RETRY="3")
OUT = os.path.dirname(__file__) + "/../out/earth/"; COG = "https://sentinel-cogs.s3.us-west-2.amazonaws.com/"; MOS = "https://sentinel-s2-l2a-mosaic-120.s3.eu-central-1.amazonaws.com/2020/%s/"
# place: lat, lon, month of the mosaic, mosaic zones, scene (or tile and months to search)
P = {"barcelona": (41.3809, 2.1228, "7/12", ["31T", "30T", "31S", "30S", "32T"], "31/T/DF/2020/7/S2B_31TDF_20200711_1_L2A"),
     "argentina": (-34.5453, -58.4498, "12/22", ["21H", "20H", "21J", "20J"], "21/H/UB/2017/5/S2A_21HUB_20170504_0_L2A"),
     "rosario": (-32.947, -60.640, "12/22", ["20H", "21H", "20J", "21J"], ("20/H/QJ", [(y, m) for y in (2022, 2023) for m in (1, 2, 3, 10, 11, 12)])),
     "paris": (48.8414, 2.2530, "7/12", ["31U", "30U", "31T", "30T", "32U"], "31/U/DQ/2022/7/S2A_31UDQ_20220719_0_L2A"),
     "qatar": (25.4207, 51.4904, "12/12", ["39R", "38R", "40R", "39Q", "38Q", "40Q"], "39/R/WJ/2022/11/S2B_39RWJ_20221125_0_L2A"),
     "miami": (25.785, -80.185, "2/21", ["17R", "16R", "17Q", "18R"], ("17/R/NJ", [(2025, m) for m in (1, 2, 3, 4, 11, 12)]))}
get = lambda u: urllib.request.urlopen(u, timeout=30).read()
def warp(url, box, w, h, how=Resampling.bilinear):
    W, S, E, N = box
    with rasterio.open("/vsicurl/" + url) as r, WarpedVRT(r, crs="EPSG:4326", transform=from_origin(W, N, (E - W) / w, (N - S) / h), width=w, height=h, resampling=how, nodata=0, src_nodata=0) as v:
        return v.read(1)
def near(k, scene, n=3400):
    la, lo = P[k][:2]; dy = .155; dx = dy / np.cos(np.radians(la)); box = (lo - dx, la - dy, lo + dx, la + dy)
    with ThreadPoolExecutor(3) as X: b = list(X.map(lambda c: warp(f"{COG}sentinel-s2-l2a-cogs/{scene}/{c}.tif", box, n, n), ("B04", "B03", "B02")))
    return np.dstack(b), box
def search(k):
    t, months = P[k][4]
    def ls(m):
        return re.findall(r"<Prefix>sentinel-s2-l2a-cogs/([^<]*_L2A)/</Prefix>", get(f"{COG}?list-type=2&delimiter=/&prefix=sentinel-s2-l2a-cogs/{t}/{m[0]}/{m[1]}/").decode())
    def cc(s):
        try: return json.loads(get(f"{COG}sentinel-s2-l2a-cogs/{s}/{s.split('/')[-1]}.json"))["properties"]["eo:cloud_cover"], s
        except Exception: return 100, s
    with ThreadPoolExecutor(24) as X:
        for c, s in sorted(X.map(cc, [s for l in X.map(ls, months) for s in l]))[:25]:
            if (near(k, s, 60)[0].max(2) > 0).mean() > .995: print(k, s, "cloud", c); return s
def main(k):
    la, lo, month, zones, sc = P[k]
    a, box = near(k, sc if isinstance(sc, str) else search(k)); np.savez(OUT + f"near_{k}", a=a, box=box)
    dy = 4.; dx = 3.2 / np.cos(np.radians(la)); box = (lo - dx, la - dy, lo + dx, la + dy); h = 4400; w = int(h * dx / dy * np.cos(np.radians(la)))
    def one(z):
        try: return np.dstack([warp(MOS % month + f"{z}/{c}.tif", box, w, h) for c in ("B04", "B03", "B02")])
        except Exception as e: return print(k, z, str(e)[:80])
    m = np.zeros((h, w, 3), "uint16")
    with ThreadPoolExecutor(6) as X:
        for t in X.map(one, zones):
            if t is not None: m = np.where(m.max(2, keepdims=True) > 0, m, t)
    np.savez(OUT + f"mid_{k}", a=m, box=box)
    p = lambda a: cv2.resize((np.clip(a / np.percentile(a[a > 0], 99), 0, 1) ** .6 * 255).astype("uint8")[:, :, ::-1], (500, 500), interpolation=3)
    cv2.imwrite(OUT + f"chk_{k}.jpg", np.vstack([p(a), p(m)])); print(k, "near", np.percentile(a, [1, 50, 99], (0, 1)).astype(int).tolist(), "mid", (m.max(2) > 0).mean().round(2), np.percentile(m[m.max(2) > 0], [1, 50, 99], 0).astype(int).tolist())
if __name__ == "__main__": main(sys.argv[1])
