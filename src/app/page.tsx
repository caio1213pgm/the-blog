import { Suspense } from "react";

import PostList from "../components/Posts/postList";
import Container from "../components/layout/container";
import Header from "../components/layout/Header";
import PrimaryPost from "../components/Posts/primaryPost";

export default async function Home() {
  return (
    <Container>
      <Header />
      <PrimaryPost
        link="#"
        image="/images/bryen_0.png"
        time="21/11/2026 21:10"
        title="Lorem ipsum dolor sit amet"
        description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt aliquam facilis dignissimos quia sed id, quasi sint officia error ducimus, dicta sapiente maxime molestiae, vitae maiores unde illo quisquam praesentium."
      />
      <Suspense fallback={<div>Carregando</div>}>
        <PostList />
      </Suspense>
      <h1>baixo</h1>
    </Container>
  );
}
