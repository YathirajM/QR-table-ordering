import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-6xl font-bold text-gold-500">404</h1>
      <p className="mt-4 text-xl">Page not found</p>
      <Link href="/" className="mt-6 px-6 py-3 bg-gold-500 text-black font-bold rounded-lg">Return Home</Link>
    </div>
  );
}
