import Image from "next/image";
import { Moon, Languages } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#040B18]/90 backdrop-blur-md border-b border-blue-500/10">

      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-8">

        {/* ================= Logo ================= */}
        <div className="flex items-center gap-4">

          <Image
            src="/images/logo.png"
            alt="GDASE Logo"
            width={120}
            height={120}
            priority
          />

          <h1 className="text-3xl font-extrabold tracking-tight">
            <span className="text-white">GDASE</span>
            <span className="text-blue-500">_meruem</span>
          </h1>

        </div>

        {/* ================= Menu ================= */}
        <div className="flex items-center gap-8">

          <a
            href="#"
            className="relative text-blue-500 font-semibold after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[2px] after:bg-blue-500"
          >
            Accueil
          </a>

          <a
            href="#"
            className="text-white hover:text-blue-400 transition-colors duration-300"
          >
            Projets
          </a>

          <a
            href="#"
            className="text-white hover:text-blue-400 transition-colors duration-300"
          >
            Recherche
          </a>

          <a
            href="#"
            className="text-white hover:text-blue-400 transition-colors duration-300"
          >
            Documentation
          </a>

          <a
            href="#"
            className="text-white hover:text-blue-400 transition-colors duration-300"
          >
            Contact
          </a>

        </div>

        {/* ================= Actions ================= */}
        <div className="flex items-center gap-4">

          <button className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-white hover:border-blue-500 hover:text-blue-400 transition">

            <Languages size={18} />

            FR

          </button>

          <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-blue-500 hover:text-blue-400 transition">

            <Moon size={18} />

          </button>

        </div>

      </div>

    </nav>
  );
}