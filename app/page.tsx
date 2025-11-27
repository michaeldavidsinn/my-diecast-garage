// src/app/page.tsx
import React from 'react';
import data from './data/inventory.json';

// Tipe data untuk TypeScript (Opsional, tapi Good Practice)
type InventoryItem = {
  location: string;
  count?: number;
  items?: string[];
  sub_categories?: {
    name: string;
    count: number;
    items: string[];
  }[];
};

const CarBadge = ({ name }: { name: string }) => (
  <div className="bg-slate-800 border border-slate-700 hover:border-blue-500 hover:bg-slate-700 text-slate-200 text-sm font-medium px-3 py-2 rounded-lg shadow-sm transition-all duration-200 cursor-default flex items-center">
    <span className="mr-2">🏎️</span>
    {name}
  </div>
);

const ShelfSection = ({ shelf }: { shelf: InventoryItem }) => {
  return (
    <div className="mb-10 bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
      <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-2">
        <h2 className="text-2xl font-bold text-blue-400">{shelf.location}</h2>
        {shelf.count && <span className="text-slate-500 text-sm font-mono">Total: {shelf.count} unit</span>}
      </div>

      {/* Case 1: Simple List (Rak Biasa) */}
      {shelf.items && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {shelf.items.map((car, idx) => (
             <CarBadge key={idx} name={car} />
          ))}
        </div>
      )}

      {/* Case 2: Sub-categories (Special Collections) */}
      {shelf.sub_categories && (
        <div className="space-y-8">
          {shelf.sub_categories.map((sub, idx) => (
            <div key={idx} className="bg-slate-800/40 p-4 rounded-xl">
              <h3 className="text-lg font-semibold text-purple-400 mb-3 flex items-center">
                {sub.name}
                <span className="ml-3 bg-purple-900/50 text-purple-200 text-xs px-2 py-0.5 rounded-full">{sub.count}</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {sub.items.map((car, cIdx) => (
                   <CarBadge key={cIdx} name={car} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Home() {
  const { collection_info, inventory } = data;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-4">
            {collection_info.title}
          </h1>
          <div className="flex justify-center gap-6 text-slate-400 font-mono text-sm">
            <p>Owner: <span className="text-slate-200">{collection_info.owner}</span></p>
            <p>Total Unit: <span className="text-blue-400 font-bold">{collection_info.total_units}</span></p>
            <p>Updated: {collection_info.last_updated}</p>
          </div>
        </header>

        {/* Inventory Grid */}
        <div className="space-y-4">
          {inventory.map((shelf, index) => (
            <ShelfSection key={index} shelf={shelf} />
          ))}
        </div>
      </div>
    </main>
  );
}