import Navbar from "../components/layout/Navbar";;
import Hero from "../components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-900">
      <Navbar />
      <Hero />
    </main>
  );
}