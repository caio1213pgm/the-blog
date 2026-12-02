import { formatDate } from "@/src/app/utils/formatDate";
import { PostProps } from "@/src/types/post";
import Image from "next/image";
import Link from "next/link";

export default function Post({
  description,
  image,
  link,
  time,
  title,
}: PostProps) {
  return (
    <div className="grid grid-cols-1 gap-8 mb-5 group">
      <Link className="w-full h-full overflow-hidden rounded-xl" href={link}>
        <Image
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-200 "
          alt={title}
          src={image}
          width={400}
          height={400}
          priority
        />
      </Link>
      <div className="flex flex-col justify-center gap-2">
        <p className="text-gray-600 text-sm">
          {formatDate({ date: time, format: "DD/MM/YYYY - HH:mm" })}
        </p>
        <h2 className="text-2xl/tight md:text-2xl font-extrabold">
          <Link href={link}>{title}</Link>
        </h2>
        <div>{description}</div>
      </div>
    </div>
  );
}
