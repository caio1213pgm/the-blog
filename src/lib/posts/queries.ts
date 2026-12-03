import { cache } from "react";
import { PostRepository } from "@/src/repositories/json-data-repository";

export const FindAllPosts = cache(async (published?: boolean) => {
  const posts = await PostRepository.findAll(published);
  return posts;
});
