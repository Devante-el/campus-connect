export type Student = {
  student_id: number;
  username: string;
  full_name: string;
  bio: string | null;
  created_at: Date;
};

export type FeedPost = {
  post_id: number;
  content: string;
  created_at: Date;
  author_id: number;
  username: string;
  full_name: string;
  community_id: number | null;
  community_name: string | null;
  like_count: number;
  comment_count: number;
  liked: boolean;
};

export type CommentRow = {
  comment_id: number;
  content: string;
  created_at: Date;
  student_id: number;
  username: string;
  full_name: string;
};

export type CommunitySummary = {
  community_id: number;
  name: string;
  description: string;
  member_count: number;
  joined: boolean;
  admin_username: string | null;
};

export type CommunityMember = {
  student_id: number;
  username: string;
  full_name: string;
  role: "member" | "admin";
  joined_at: Date;
};

export type FriendStatus = "pending" | "accepted" | "declined";

export type FriendRequestRow = {
  student_id: number;
  username: string;
  full_name: string;
  created_at: Date;
};

export type PersonLite = {
  student_id: number;
  username: string;
  full_name: string;
};

export type SearchStudent = PersonLite & {
  out_status: FriendStatus | null;
  in_status: FriendStatus | null;
};

export type ProfileStats = {
  posts: number;
  comments: number;
  likes: number;
  friends: number;
  communities: number;
};

export type Relation = {
  out_status: FriendStatus | null;
  in_status: FriendStatus | null;
};

export type JoinedCommunity = {
  community_id: number;
  name: string;
  role: "member" | "admin";
};

/* Hasil server action untuk form yang butuh pesan error inline */
export type ActionState = { error: string | null };
