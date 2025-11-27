import Link from 'next/link';
import { getAllPosts } from '@/lib/api';

export default function Home() {
  const posts = getAllPosts();
  return (
    <main>
      <h1>Digital Garden</h1>
      <div className="grid">
        {posts.map((post) => (
          <Link href={`/posts/${post.slug}`} key={post.slug} className="card block">
            <span className="date">{post.date}</span>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
