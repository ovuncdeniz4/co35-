import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on colour, light, materials and the making of considered interiors.",
};

export default function JournalPage() {
  return (
    <main id="main">
      <header className="journal-head">
        <h1>journal</h1>
      </header>
      <section className="journal-grid">
        {posts.map((post) => (
          <Link className="journal-card" href={`/journal/${post.slug}`} key={post.slug}>
            <Image src={post.image} alt={post.imageAlt} width={800} height={520} />
            <div className="journal-card-body">
              <p className="meta">
                {post.dateLabel} · {post.readMinutes} min read
              </p>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
