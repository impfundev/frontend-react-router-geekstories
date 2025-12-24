export type Author = {
  name: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string;
  published: boolean;
  create_at: number;
  update_at: string;
  author: Author;
  tags: {
    id: string;
    name: string;
  }[];
};

export type Tag = {
  id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  create_at: number;
  update_at: string;
};

export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  password?: string;
  confirm_password?: string;
  create_at: number;
  update_at: string;
};

export type Site = {
  id: string;
  name: string;
  description: string;
  is_used: boolean;
  create_at: number;
  update_at: string;
};

export type FetchResponse = {
  draw: string;
  recordsTotal: number;
  recordsFiltered: number;
  data: any[];
};

export type PostListProps = {
  posts: Post[];
  onEdit?: (post: Post) => void;
  onDelete?: (post: Post) => void;
};

export type TagListProps = {
  tags: Tag[];
  onEdit?: (tag: Tag) => void;
  onDelete?: (tag: Tag) => void;
};

export type SiteListProps = {
  sites: Site[];
  onEdit?: (tag: Site) => void;
  onDelete?: (tag: Site) => void;
};

export type Profile = {
  id: string;
  name: string;
  username: string;
  email: string;
};
