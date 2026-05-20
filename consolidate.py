"""Consolidate gallery-dl JSON output into a single data.json for the site."""
import json
import re
from pathlib import Path
from collections import defaultdict
import urllib.request

POSTS_DIR = Path("site/public/content/posts")
OUT_FILE = Path("site/public/content/data.json")
PROFILE_PIC = Path("site/public/content/profile.jpg")

posts_by_id = defaultdict(lambda: {"images": []})
profile = None

json_files = sorted(POSTS_DIR.glob("*.json"))
print(f"[INFO] reading {len(json_files)} json files")

for jf in json_files:
    with open(jf, "r", encoding="utf-8") as f:
        data = json.load(f)
    post_id = data.get("post_id") or data.get("media_id")
    if not post_id:
        continue

    img_file = jf.name.replace(".json", "")
    img_path = POSTS_DIR / img_file
    if not img_path.exists():
        continue

    p = posts_by_id[post_id]
    p["images"].append(f"/content/posts/{img_file}")

    # Keep first-seen metadata
    if "shortcode" not in p:
        p["id"] = post_id
        p["shortcode"] = data.get("post_shortcode") or data.get("shortcode")
        p["caption"] = data.get("description", "") or ""
        p["date"] = data.get("post_date") or data.get("date")
        p["likes"] = data.get("likes", 0)
        p["url"] = data.get("post_url", "")
        p["location"] = data.get("location_slug", "")
        p["tagged"] = [t.get("username") for t in data.get("tagged_users", []) if t.get("username")]
        p["width"] = data.get("width_original") or data.get("width")
        p["height"] = data.get("height_original") or data.get("height")

    # Capture profile once
    global_owner = data.get("owner") or {}
    if profile is None and global_owner:
        profile = {
            "username": global_owner.get("username") or data.get("username"),
            "full_name": global_owner.get("full_name") or data.get("fullname"),
            "is_verified": global_owner.get("is_verified", False),
            "profile_pic_url": global_owner.get("profile_pic_url"),
            "profile_pic_hd": (global_owner.get("hd_profile_pic_url_info") or {}).get("url"),
        }

posts = list(posts_by_id.values())
# Sort newest first
posts.sort(key=lambda x: x.get("date", ""), reverse=True)

# Download profile pic
if profile and profile.get("profile_pic_hd"):
    try:
        req = urllib.request.Request(profile["profile_pic_hd"], headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            PROFILE_PIC.write_bytes(resp.read())
        profile["profile_pic_local"] = "/content/profile.jpg"
        print(f"[INFO] profile pic saved")
    except Exception as e:
        print(f"[WARN] profile pic failed: {e}")

out = {
    "profile": profile or {"username": "vi_furniture", "full_name": "VI Furniture"},
    "stats": {
        "total_posts": len(posts),
        "total_images": sum(len(p["images"]) for p in posts),
        "total_likes": sum(p.get("likes", 0) for p in posts),
    },
    "posts": posts,
}

OUT_FILE.write_text(json.dumps(out, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"[DONE] {len(posts)} posts, {out['stats']['total_images']} images -> {OUT_FILE}")
if profile:
    print(f"       profile: {profile.get('full_name')} (@{profile.get('username')}) verified={profile.get('is_verified')}")
