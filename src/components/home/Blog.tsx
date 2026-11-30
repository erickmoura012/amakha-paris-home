import { posts, type Post } from "@/data/content";
import { Section } from "@/components/ui/Section";

function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex flex-col max-lg:w-[280px] max-lg:shrink-0 max-lg:snap-start">
      <a href={`#blog-${post.id}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
        <img src={post.image} alt="" width={376} height={170} loading="lazy" className="h-[170px] w-full object-cover transition-transform duration-(--duration-base) group-hover:scale-[1.03]" />
      </a>
      <div className="flex min-h-[280px] flex-1 flex-col gap-4 bg-white px-4 py-10 shadow-post max-lg:min-h-0 max-lg:px-4 max-lg:py-6">
        <h3 className="text-xl leading-[26px] font-medium">
          <a href={`#blog-${post.id}`} className="hover:underline">{post.title}</a>
        </h3>
        <p className="clamp-5 text-sm leading-[18px]">{post.excerpt}</p>
        <a href={`#blog-${post.id}`} className="text-sm leading-[18px] font-medium uppercase transition-colors duration-(--duration-fast) hover:text-yellow-text">
          Leia mais<span className="sr-only"> {post.moreLabel}</span>
        </a>
      </div>
    </article>
  );
}

/** Blog: 3 cards de 376×450. O Figma cola o blog no bloco anterior; o respiro de 32px é o padding interno. */
export function Blog() {
  return (
    <Section id="blog" title="Nosso Blog" flush className="py-8 max-lg:px-0">
      <div className="mt-5 grid grid-cols-3 gap-5 max-lg:scroll-strip max-lg:flex max-lg:gap-4 max-lg:px-4 max-lg:pb-3">
        {posts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </Section>
  );
}
