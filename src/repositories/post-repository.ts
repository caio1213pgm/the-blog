import { PostModal } from "../models/post/post-model";

export interface PostRepositoryData {
  findAll(published?: boolean): Promise<PostModal[]>;
  findUnique(id: string): Promise<PostModal>;
  createPost(post: PostModal): void;
}
