
import React from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Aura Smart Refrigerator",
    category: "Cooling",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    price: "$3,499"
  },
  {
    id: 2,
    name: "Nova Induction Hub",
    category: "Cooking",
    image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=800",
    price: "$1,899"
  },
  {
    id: 3,
    name: "PureFlow Air Purifier",
    category: "Air Quality",
    image: "https://images.unsplash.com/photo-1599401869264-07399248aef8?auto=format&fit=crop&q=80&w=800",
    price: "$899"
  },
  {
    id: 4,
    name: "ZenWash Silent Pro",
    category: "Laundry",
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&q=80&w=800",
    price: "$2,299"
  }
];

const FeaturedProducts: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
        <div className="max-w-xl text-left w-full">
          <h2 className="text-[#ed155d] text-sm font-bold tracking-widest uppercase mb-4">Masterpieces</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-neutral-900">The Core Collection.</h3>
        </div>
        <button className="text-[#ed155d] font-bold flex items-center gap-2 hover:gap-4 transition-all group shrink-0">
          View all products 
          <span className="transform group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100 mb-6 border border-neutral-100">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-neutral-900 border border-neutral-200/50 shadow-sm">
                {product.price}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <button className="w-full py-3 bg-neutral-900 text-white rounded-xl font-bold text-sm shadow-xl">
                  Quick View
                </button>
              </div>
            </div>
            <p className="text-[#ed155d] text-[10px] font-bold tracking-[0.2em] uppercase mb-1">{product.category}</p>
            <h4 className="text-xl font-bold text-neutral-900 group-hover:text-[#ed155d] transition-colors">{product.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
