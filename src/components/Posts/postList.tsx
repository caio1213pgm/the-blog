import Post from ".";
import { FindAllPosts } from "@/src/lib/posts/queries";

export default async function PostList() {
  const posts = await FindAllPosts(true);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {posts.slice(1).map((post) => (
        <div key={post.id} className="">
          <Post
            link={`Post/${post.slug}`}
            image={post.coverImageUrl}
            time={post.createdAt}
            title={post.title}
            description={post.excerpt}
          />
        </div>
      ))}
    </div>
  );
}
