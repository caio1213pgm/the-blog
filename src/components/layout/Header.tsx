import Link from "next/link";

export default function Header() {
  return (
    <header>
      <h1 className="text-4xl font-extrabold py-6 sm:text-5xl">
        <Link href="/">The Blog.</Link>
      </h1>
    </header>
  );
}
