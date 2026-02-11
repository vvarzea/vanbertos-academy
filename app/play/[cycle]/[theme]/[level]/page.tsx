"use client"

import { useState } from "react";

export default function Play() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Área de Jogo</h2>

      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: 36 }).map((_, i) => {
          const cx = i % 6;
          const cy = Math.floor(i / 6);

          return (
            <div key={i} className="w-14 h-14 bg-slate-100 rounded-xl grid place-items-center">
              {cx === x && cy === y && "🤖"}
            </div>
          );
        })}
      </div>

      <div className="flex gap-2">
        <button onClick={() => setY(y - 1)} className="bg-blue-500 text-white px-4 py-2 rounded-xl">⬆️</button>
        <button onClick={() => setY(y + 1)} className="bg-blue-500 text-white px-4 py-2 rounded-xl">⬇️</button>
        <button onClick={() => setX(x - 1)} className="bg-blue-500 text-white px-4 py-2 rounded-xl">⬅️</button>
        <button onClick={() => setX(x + 1)} className="bg-blue-500 text-white px-4 py-2 rounded-xl">➡️</button>
      </div>
    </div>
  );
}
