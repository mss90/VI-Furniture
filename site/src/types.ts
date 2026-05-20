export interface Profile {
  username: string;
  full_name: string;
  is_verified: boolean;
  profile_pic_url?: string;
  profile_pic_hd?: string;
  profile_pic_local?: string;
}

export interface Post {
  id: string;
  shortcode: string;
  caption: string;
  date: string;
  likes: number;
  url: string;
  location?: string;
  tagged?: string[];
  width?: number;
  height?: number;
  images: string[];
}

export interface Stats {
  total_posts: number;
  total_images: number;
  total_likes: number;
}

export interface SiteData {
  profile: Profile;
  stats: Stats;
  posts: Post[];
}
