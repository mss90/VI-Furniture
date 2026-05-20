"""
Convert all curated VI Furniture photos to WebP at multiple sizes for srcset.
Generates: <basename>.webp (1600w) and <basename>-800.webp + <basename>-1200.webp
Updates data.json to reference webp paths.
"""
import json
from pathlib import Path
from PIL import Image

CONTENT = Path("site/public/content")
DATA_JSON = CONTENT / "data.json"
SIZES = [("", 1600), ("-1200", 1200), ("-800", 800)]  # (suffix, max-width)
QUALITY = 82


def convert(src: Path) -> dict:
    """Convert one JPG to multiple WebP sizes. Return path map."""
    if not src.exists() or src.suffix.lower() not in (".jpg", ".jpeg"):
        return {}
    try:
        img = Image.open(src).convert("RGB")
    except Exception as e:
        print(f"  [SKIP] {src.name} -> {e}")
        return {}

    out_paths = {}
    w, h = img.size
    for suffix, max_w in SIZES:
        target_w = min(w, max_w)
        target_h = int(h * target_w / w)
        resized = img.resize((target_w, target_h), Image.LANCZOS) if target_w != w else img
        out = src.with_name(src.stem + suffix + ".webp")
        resized.save(out, "WEBP", quality=QUALITY, method=5)
        out_paths[max_w] = out
    return out_paths


def main():
    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    total = 0
    saved_bytes = 0

    # Profile pic
    profile_jpg = CONTENT / "profile.jpg"
    if profile_jpg.exists():
        before = profile_jpg.stat().st_size
        outs = convert(profile_jpg)
        if outs:
            after = sum(p.stat().st_size for p in outs.values())
            saved_bytes += max(0, before - after)
            total += 1
            data["profile"]["profile_pic_local"] = "/content/profile.webp"

    # All post images
    for post in data["posts"]:
        new_images = []
        for img_path in post.get("images", []):
            abs_path = CONTENT / Path(img_path.lstrip("/")).relative_to("content")
            before = abs_path.stat().st_size if abs_path.exists() else 0
            outs = convert(abs_path)
            if outs:
                after = sum(p.stat().st_size for p in outs.values())
                saved_bytes += max(0, before - after)
                total += 1
                # Replace .jpg -> .webp in the data path (1600w main)
                new_img = img_path.rsplit(".", 1)[0] + ".webp"
                new_images.append(new_img)
            else:
                new_images.append(img_path)
        post["images"] = new_images
        if "editorial_images" in post:
            post["editorial_images"] = [
                p.rsplit(".", 1)[0] + ".webp" if (CONTENT / Path(p.lstrip("/")).relative_to("content")).with_suffix(".webp").exists() else p
                for p in post["editorial_images"]
            ]

    DATA_JSON.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[DONE] converted {total} images, saved ~{saved_bytes // 1024} KB")


if __name__ == "__main__":
    main()
