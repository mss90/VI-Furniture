"""Scrape vi_furniture Instagram → site/public/content/"""
import instaloader
import json
import sys
from pathlib import Path
from itertools import islice

USERNAME = "vi_furniture"
MAX_POSTS = 40
OUT_DIR = Path(__file__).parent / "site" / "public" / "content"
POSTS_DIR = OUT_DIR / "posts"

OUT_DIR.mkdir(parents=True, exist_ok=True)
POSTS_DIR.mkdir(parents=True, exist_ok=True)

L = instaloader.Instaloader(
    dirname_pattern=str(POSTS_DIR),
    filename_pattern="{shortcode}",
    download_videos=False,
    download_video_thumbnails=True,
    download_geotags=False,
    download_comments=False,
    save_metadata=False,
    compress_json=False,
    quiet=False,
    max_connection_attempts=2,
)

try:
    profile = instaloader.Profile.from_username(L.context, USERNAME)
except Exception as e:
    print(f"[FATAL] could not load profile: {e}")
    sys.exit(1)

profile_data = {
    "username": profile.username,
    "full_name": profile.full_name,
    "biography": profile.biography,
    "followers": profile.followers,
    "following": profile.followees,
    "posts_count": profile.mediacount,
    "external_url": profile.external_url,
    "is_verified": profile.is_verified,
    "profile_pic_url": profile.profile_pic_url,
}

# Save profile pic
try:
    L.download_profilepic(profile)
except Exception as e:
    print(f"[WARN] profile pic: {e}")

print(f"[INFO] profile: {profile.username} | {profile.followers} followers | {profile.mediacount} posts")
print(f"[INFO] downloading up to {MAX_POSTS} posts...")

posts_meta = []
count = 0
for post in islice(profile.get_posts(), MAX_POSTS):
    try:
        L.download_post(post, target=POSTS_DIR.name)
        posts_meta.append({
            "shortcode": post.shortcode,
            "caption": post.caption or "",
            "date": post.date_utc.isoformat(),
            "likes": post.likes,
            "comments": post.comments,
            "is_video": post.is_video,
            "url": f"https://instagram.com/p/{post.shortcode}/",
            "image": f"posts/{post.shortcode}.jpg",
            "typename": post.typename,
        })
        count += 1
        print(f"  [{count}/{MAX_POSTS}] {post.shortcode} | {post.likes} likes")
    except Exception as e:
        print(f"  [SKIP] {post.shortcode}: {e}")

profile_data["scraped_posts"] = len(posts_meta)
profile_data["posts"] = posts_meta

with open(OUT_DIR / "data.json", "w", encoding="utf-8") as f:
    json.dump(profile_data, f, indent=2, ensure_ascii=False)

print(f"\n[DONE] {count} posts → {OUT_DIR / 'data.json'}")
