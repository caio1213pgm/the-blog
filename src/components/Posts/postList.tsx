import { PostRepository } from "@/src/repositories/json-data-repository";
import Post from ".";

export default async function PostList() {
  const posts = await PostRepository.findAll();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {posts.map((post) => (
        <div key={post.id} className="">
          <Post
            link={`Post/${post.slug}`}
            image={post.coverImageUrl}
            time={post.updatedAt}
            title={post.title}
            description={post.excerpt}
          />
        </div>
      ))}
    </div>
  );
}
