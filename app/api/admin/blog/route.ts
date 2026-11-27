import { withSiteRevalidation } from '@/lib/revalidateSite';
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { 
  getLiveBlogPostsAsync, 
  saveLiveBlogPostsAsync, 
  addLiveBlogPostAsync, 
  updateLiveBlogPostAsync, 
  deleteLiveBlogPostAsync, 
  BlogPost 
} from '@/lib/blogData';

function triggerBlogRevalidation(slug?: string) {
  try {
    revalidatePath('/', 'layout');
    revalidatePath('/blog');
    revalidatePath('/en/blog');
    revalidatePath('/ar/blog');
    revalidatePath('/[locale]/blog', 'page');
    revalidatePath('/blog/[slug]', 'page');
    revalidatePath('/[locale]/blog/[slug]', 'page');
    if (slug) {
      revalidatePath(`/blog/${slug}`);
      revalidatePath(`/en/blog/${slug}`);
      revalidatePath(`/ar/blog/${slug}`);
      revalidatePath(`/[locale]/blog/${slug}`);
    }
  } catch (e) {
    // Non-fatal in local dev
  }
}

// GET all live blog posts
export async function GET() {
  try {
    const posts = await getLiveBlogPostsAsync();
    const categories = Array.from(new Set(posts.map(p => p.category)));
    return NextResponse.json({ success: true, posts, categories });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST create new blog post or bulk save
async function handlePOST(req: Request) {
  try {
    const body = (await req.json()) as any;

    // Check if bulk sync or single post
    if (body.bulk && Array.isArray(body.posts)) {
      await saveLiveBlogPostsAsync(body.posts);
      triggerBlogRevalidation();
      return NextResponse.json({ success: true, count: body.posts.length });
    }

    const post: BlogPost = {
      id: body.id || `post-${Date.now()}`,
      slug: (body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')),
      title: body.title || 'Untitled Article',
      excerpt: body.excerpt || '',
      category: body.category || 'Digital Marketing',
      date: body.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: body.readTime || '5 min read',
      author: body.author || 'Muzammil Zammil',
      authorRole: body.authorRole || 'Founder & Digital Strategist at Zaviroq',
      authorAvatar: body.authorAvatar || '/assets/images/zaviroq-founder.png',
      authorBio: body.authorBio || '',
      image: body.image || '/assets/images/digital-marketing-laptop-3d.png',
      featured: Boolean(body.featured),
      tags: Array.isArray(body.tags) ? body.tags : ['Digital Marketing', 'SEO'],
      lead: body.lead || body.excerpt || '',
      sections: Array.isArray(body.sections) ? body.sections : [],
      content: Array.isArray(body.content) ? body.content : [body.excerpt || ''],
    };

    // If marked as featured, unfeature others
    if (post.featured) {
      const existing = await getLiveBlogPostsAsync();
      const updated = existing.map(p => ({ ...p, featured: p.id === post.id }));
      await saveLiveBlogPostsAsync([post, ...updated.filter(p => p.id !== post.id)]);
    } else {
      await addLiveBlogPostAsync(post);
    }

    triggerBlogRevalidation(post.slug);
    return NextResponse.json({ success: true, post });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT update existing blog post
async function handlePUT(req: Request) {
  try {
    const body = (await req.json()) as any;
    if (!body.id && !body.slug) {
      return NextResponse.json({ success: false, error: 'Post ID or slug is required' }, { status: 400 });
    }

    const existingPosts = await getLiveBlogPostsAsync();
    const index = existingPosts.findIndex(p => p.id === body.id || p.slug === body.slug);

    if (index === -1) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }

    const current = existingPosts[index];
    const updatedPost: BlogPost = {
      ...current,
      ...body,
      id: current.id,
      slug: body.slug || current.slug,
      sections: Array.isArray(body.sections) ? body.sections : current.sections,
      tags: Array.isArray(body.tags) ? body.tags : current.tags,
    };

    // If marked as featured, unfeature others
    let updatedList = existingPosts.map(p => (p.id === updatedPost.id ? updatedPost : p));
    if (updatedPost.featured) {
      updatedList = updatedList.map(p => ({
        ...p,
        featured: p.id === updatedPost.id,
      }));
    }

    await saveLiveBlogPostsAsync(updatedList);
    triggerBlogRevalidation(updatedPost.slug);

    return NextResponse.json({ success: true, post: updatedPost });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE a blog post
async function handleDELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const idOrSlug = searchParams.get('id') || searchParams.get('slug');

    if (!idOrSlug) {
      return NextResponse.json({ success: false, error: 'Post ID or slug required' }, { status: 400 });
    }

    await deleteLiveBlogPostAsync(idOrSlug);
    triggerBlogRevalidation();

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export const POST = withSiteRevalidation(handlePOST);

export const PUT = withSiteRevalidation(handlePUT);

export const DELETE = withSiteRevalidation(handleDELETE);
