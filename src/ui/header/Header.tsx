import Link from "next/link";

export function Header() {
  return (
    <header className="py-6 border-b">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/" className="text-2xl font-bold hover:opacity-80">
          GitHub Repository Search
        </Link>
      </div>
    </header>
  );
}
