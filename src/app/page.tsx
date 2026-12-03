import { Suspense } from "react";
import PostList from "../components/Posts/postList";
import PrimaryPost from "../components/Posts/primaryPost";

export default async function Home() {
  return (
    <>
      <PrimaryPost />
      <Suspense fallback={<div>Carregando</div>}>
        <PostList />
      </Suspense>
    </>
  );
}
