import type { APIRoute } from 'astro';
import { resolveCategory } from '../config/site';
import { getPublishedPosts } from '../utils/blog';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const data = posts.map((post) => {
    const cat = resolveCategory(post.data.category);
    return {
      id: post.id,
      title: post.data.title,
      description: post.data.description,
      category: cat.label,
      categoryIcon: cat.icon,
      tags: post.data.tags,
    };
  });

  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
