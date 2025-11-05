export interface User {
  id: number;
  username: string;
  token?: string;
}

export interface Post {
  id: number;
  userid: number;
  username: string;
  content: string;
  createdat: string;
}

export interface UserProfile {
  id: number;
  username: string;
  followersCount: number;
  postsCount: number;
  isFollowing: boolean;
}