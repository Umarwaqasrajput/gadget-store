export default function RGBBackground() {
  return (
    <>
      {/* big animated gradient */}
      <div className="fixed inset-0 -z-20">
        <div className="absolute inset-0 animate-rgb opacity-30 blur-2xl" />
        {/* layered soft blobs for depth */}
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-gradient-to-br from-pink-500 via-red-400 to-yellow-300 opacity-20 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 opacity-15 blur-3xl" />
      </div>
    </>
  );
}
