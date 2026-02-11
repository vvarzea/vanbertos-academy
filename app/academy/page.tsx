import Link from "next/link";

export default function Academy() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Níveis</h2>
      <Link href="/play/1ciclo/oceano/1" className="block p-6 bg-white shadow rounded-2xl">
        Nível 1 - Oceano
      </Link>
    </div>
  );
}
