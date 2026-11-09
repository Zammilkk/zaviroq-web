export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  image: string;
  featured?: boolean;
  content: string[];
}

// Active production blog posts (Demo blogs removed)
export const allBlogPosts: BlogPost[] = [];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return allBlogPosts.find((p) => p.slug === slug || p.id === slug);
}
