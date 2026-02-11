import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl font-bold">VanBerto’s Academy</h1>
      <Link href="/academy" className="bg-blue-500 text-white px-6 py-2 rounded-xl">
        Começar
      </Link>
    </div>
  );
}
