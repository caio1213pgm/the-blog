import { Suspense } from "react";

import PostList from "../components/Posts/postList";
import Container from "../components/layout/container";
import Header from "../components/layout/Header";
import PrimaryPost from "../components/Posts/primaryPost";

export default async function Home() {
  return (
    <Container>
      <Header />
      <PrimaryPost />
      <Suspense fallback={<div>Carregando</div>}>
        <PostList />
      </Suspense>
      <h1>baixo</h1>
    </Container>
  );
}
