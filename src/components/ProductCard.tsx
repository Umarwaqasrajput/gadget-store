interface Props {
  image: string;
  name: string;
  price: string;
  desc?: string;
}
export default function ProductCard({ image, name, price, desc }: Props) {
  return (
    <div className="bg-black/50 glass border border-white/6 rounded-2xl p-4 hover:shadow-xl hover:shadow-pink-500/30 transition transform hover:-translate-y-2 float-slow">
      <div className="w-full h-44 rounded-lg overflow-hidden mb-3">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-white font-semibold">{name}</h3>
      <p className="text-sm text-gray-300 my-2">{desc || "High quality gadget with great features."}</p>
      <div className="flex items-center justify-between mt-4">
        <span className="text-cyan-300 font-bold">{price}</span>
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold">Buy</button>
      </div>
    </div>
  );
}
