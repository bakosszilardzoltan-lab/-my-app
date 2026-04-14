"use client";
import { useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(true);

  const profiles = [
  { id: 1, name: "Anna", country: "France", role: "Model", img: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "Luca", country: "Italy", role: "Photographer", img: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "Maya", country: "USA", role: "Influencer", img: "https://i.pravatar.cc/150?img=3" }
];

  return (
    <div className={dark ? "bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      
      <div className="flex justify-between p-4 border-b">
        <h1 className="text-2xl font-bold">KOLLAB</h1>
        <button onClick={() => setDark(!dark)} className="border px-3 py-1 rounded">
          Toggle
        </button>
      </div>

      <div className="text-center p-6 text-xl">
        Where Creators & Brands Collaborate
      </div>

      <div className="grid grid-cols-2 gap-4 p-6">
        {profiles.map(p => (
          <div key={p.id} className="border p-4 rounded-xl">
            <img src={p.img} className="w-20 h-20 rounded-full" />
            <h2>{p.name}</h2>
            <p>{p.country}</p>
          </div>
        ))}
      </div>

    </div>
  );
}