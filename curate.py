"""
Auto-curate scraped IG images: flag promo/pricing graphics so the site only shows
the editorial photography.

Heuristics (any of these flips an image to non-editorial):
  1) Bright pure-red pixels above a threshold  -> sale-tag red ($XX, OFF, etc.)
  2) Bright pure-white text-on-image patches    -> price/promo overlays
  3) High color saturation overall              -> graphic design, not photography

Writes site/public/content/curated.json with a list of approved shortcodes and
the data.json is rewritten with showcase: bool per post.
"""
import json
from pathlib import Path
from PIL import Image
import numpy as np

CONTENT = Path("site/public/content")
DATA_JSON = CONTENT / "data.json"
CURATED_JSON = CONTENT / "curated.json"
MANUAL_OVERRIDE = CONTENT / "manual_overrides.json"  # optional: { "force_include": [...], "force_exclude": [...] }

# Sensitivity knobs
RED_PIXEL_PCT_MAX = 0.008      # 0.8% of pixels saturated red triggers a flag
SAT_AVG_MAX = 0.42             # mean saturation above this -> too graphic
WHITE_HIGHLIGHT_PCT_MAX = 0.28 # 28% near-white blown-out pixels -> promo card
SAMPLE_SIZE = 320              # downscale before analysis (much faster)


def analyze(img_path: Path) -> dict:
    try:
        img = Image.open(img_path).convert("RGB")
    except Exception as e:
        return {"ok": False, "reason": f"open_failed:{e}", "score": {}}
    img.thumbnail((SAMPLE_SIZE, SAMPLE_SIZE))
    rgb = np.asarray(img, dtype=np.float32) / 255.0  # H W 3

    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    maxc = rgb.max(axis=-1)
    minc = rgb.min(axis=-1)
    val = maxc
    sat = np.where(maxc > 0, (maxc - minc) / np.where(maxc > 0, maxc, 1), 0)

    # Hue (0..1)
    delta = maxc - minc
    hue = np.zeros_like(maxc)
    mask = delta > 1e-6
    rc = np.where(mask, (maxc - r) / np.where(delta > 0, delta, 1), 0)
    gc = np.where(mask, (maxc - g) / np.where(delta > 0, delta, 1), 0)
    bc = np.where(mask, (maxc - b) / np.where(delta > 0, delta, 1), 0)
    hue = np.where(r == maxc, bc - gc, np.where(g == maxc, 2 + rc - bc, 4 + gc - rc)) / 6.0
    hue = hue % 1.0

    # Saturated red: hue near 0 or near 1, with high sat & medium value
    red_band = ((hue < 0.04) | (hue > 0.96)) & (sat > 0.55) & (val > 0.45)
    red_pct = red_band.mean()

    # Near-white pixels (promo cards / pricing overlays sit on these)
    near_white = (val > 0.96) & (sat < 0.08)
    white_pct = near_white.mean()

    # Mean saturation across the frame
    sat_avg = float(sat.mean())

    promo_red = red_pct > RED_PIXEL_PCT_MAX
    too_graphic = sat_avg > SAT_AVG_MAX
    too_white = white_pct > WHITE_HIGHLIGHT_PCT_MAX

    is_editorial = not (promo_red or too_graphic or too_white)

    return {
        "ok": True,
        "is_editorial": bool(is_editorial),
        "score": {
            "red_pct": round(float(red_pct), 5),
            "white_pct": round(float(white_pct), 5),
            "sat_avg": round(sat_avg, 4),
        },
        "flags": {
            "promo_red": bool(promo_red),
            "too_graphic": bool(too_graphic),
            "too_white": bool(too_white),
        },
    }


def main():
    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))

    overrides = {"force_include": [], "force_exclude": []}
    if MANUAL_OVERRIDE.exists():
        try:
            overrides = {**overrides, **json.loads(MANUAL_OVERRIDE.read_text(encoding="utf-8"))}
        except Exception:
            pass
    force_in = set(overrides.get("force_include", []))
    force_out = set(overrides.get("force_exclude", []))

    audit = []
    kept_shortcodes = []
    for post in data["posts"]:
        sc = post.get("shortcode")
        images = post.get("images", [])
        per_image = []
        editorial_images = []
        for rel in images:
            abs_path = Path("site/public") / rel.lstrip("/")
            a = analyze(abs_path)
            per_image.append({"image": rel, **a})
            if a.get("ok") and a.get("is_editorial"):
                editorial_images.append(rel)

        # Showcase if AT LEAST ONE image is editorial — we only render the clean ones.
        showcase = bool(editorial_images)

        if sc in force_in:
            showcase = True
            editorial_images = images
        if sc in force_out:
            showcase = False
            editorial_images = []

        post["showcase"] = showcase
        post["editorial_images"] = editorial_images
        # rewrite the cover to the first editorial image
        if editorial_images:
            post["images"] = editorial_images

        audit.append({
            "shortcode": sc,
            "showcase": showcase,
            "image_audit": per_image,
        })
        if showcase:
            kept_shortcodes.append(sc)

    DATA_JSON.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    CURATED_JSON.write_text(
        json.dumps({"kept": kept_shortcodes, "audit": audit}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )

    print(f"[CURATE] {len(kept_shortcodes)} / {len(data['posts'])} posts kept as showcase")
    for a in audit:
        flag = "OK " if a["showcase"] else "SKIP"
        bad = [im for im in a["image_audit"] if not im.get("is_editorial")]
        why = ""
        if bad:
            f = bad[0].get("flags", {})
            why = "/".join(k for k, v in f.items() if v)
        print(f"  [{flag}] {a['shortcode']}  ({len(a['image_audit'])} imgs)  {why}")


if __name__ == "__main__":
    main()
