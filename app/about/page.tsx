import Link from "next/link";

export default function About() {
  return (
    <main className="p-6 font-sans">
      <h1 className="text-3xl font-bold text-blue-600">About page</h1>
      <p className="mt-2">Halaman ini dibuat dengan Tailwind CSS.</p>
        <Link href="/" className="text-blue-500 hover:underline">Kembali ke Home</Link>
    </main>
  );
}
