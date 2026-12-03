import { FindAllPosts } from "@/src/lib/posts/queries";
import { formatDate } from "@/src/utils/formatDate";
import Image from "next/image";
import Link from "next/link";

export default async function PrimaryPost() {
  const posts = await FindAllPosts(true);
  const firstPost = posts[0];
  const postLink = `Post/${firstPost.slug}`;
  return (
    <div className="grid grid-cols-1 gap-8 mb-5 md:grid-cols-2 group">
      <Link
        className="w-full h-full overflow-hidden rounded-xl"
        href={postLink}
      >
        <Image
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-200 "
          alt={firstPost.title}
          src={firstPost.coverImageUrl}
          width={1200}
          height={720}
          priority
        />
      </Link>
      <div className="flex flex-col justify-center gap-2">
        <p className="text-gray-600 text-sm">
          {formatDate({
            date: firstPost.createdAt,
            format: "DD/MM/YYYY - HH:mm",
          })}
        </p>
        <h1 className="text-2xl/tight md:text-3xl font-extrabold">
          <Link href={postLink}>{firstPost.title}</Link>
        </h1>
        <div>{firstPost.excerpt}</div>
      </div>
    </div>
  );
}
