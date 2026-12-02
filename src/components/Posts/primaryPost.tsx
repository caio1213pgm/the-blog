import { PostProps } from "@/src/types/post";
import Image from "next/image";
import Link from "next/link";

export default function PrimaryPost({
  description,
  time,
  title,
  link,
  image,
}: PostProps) {
  return (
    <div className="grid grid-cols-1 gap-8 mb-5 md:grid-cols-2 group">
      <Link className="w-full h-full overflow-hidden rounded-xl" href={link}>
        <Image
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-200 "
          alt={title}
          src={image}
          width={1200}
          height={720}
          priority
        />
      </Link>
      <div className="flex flex-col justify-center gap-2">
        <p className="text-gray-600 text-sm">{time}</p>
        <h1 className="text-2xl/tight md:text-3xl font-extrabold">
          <Link href={link}>{title}</Link>
        </h1>
        <div>{description}</div>
      </div>
    </div>
  );
}
