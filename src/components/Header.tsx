export default function Header({ title = "Welcome" }: { title?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-4xl font-extrabold gradient-text">{title}</h1>
      <p className="text-gray-300 mt-2">Handpicked gadgets with glowing style.</p>
    </div>
  );
}
