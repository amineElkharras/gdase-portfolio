import Image from "next/image";
import { FileText } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLichess, SiGmail } from "react-icons/si";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#040B18]">

      {/* Halo principal */}
      <div className="absolute -top-40 right-0 w-[900px] h-[900px] rounded-full bg-blue-600/10 blur-[180px]" />
      <div className="absolute bottom-0 left-0 w-[700px] h-[700px] rounded-full bg-blue-900/20 blur-[150px]" />

      {/* Fond quadrillé */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59,130,246,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,.12) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Petits points */}
      <div className="absolute top-24 right-28 grid grid-cols-10 gap-4 opacity-40">
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="w-1 h-1 rounded-full bg-blue-500"
          />
        ))}
      </div>

      {/* Lignes techniques */}
      <div className="absolute inset-0 pointer-events-none">

        <svg
          className="absolute right-0 top-0 w-full h-full opacity-20"
          viewBox="0 0 1600 900"
          fill="none"
        >
          <path
            d="M900 50 L1500 650"
            stroke="#3B82F6"
            strokeWidth="2"
          />

          <path
            d="M980 0 L1600 620"
            stroke="#60A5FA"
            strokeWidth="1.5"
          />

          <path
            d="M1120 80 L1600 560"
            stroke="#2563EB"
            strokeWidth="2"
          />

          <circle
            cx="1280"
            cy="280"
            r="180"
            stroke="#3B82F6"
            strokeWidth="2"
            opacity="0.3"
          />

          <circle
            cx="1280"
            cy="280"
            r="260"
            stroke="#3B82F6"
            strokeWidth="1"
            opacity="0.15"
          />
        </svg>

      </div>

      {/* ================= CONTENU ================= */}

      <div className="relative z-10 max-w-7xl mx-auto h-[calc(100vh-80px)] grid md:grid-cols-2 items-center gap-10 px-12 pt-20">

        {/* Texte */}

        <div>

          <p className="text-blue-400 text-xl mb-5 tracking-widest uppercase">
            Bonjour, je suis
          </p>

          <h1 className="text-7xl font-black leading-none text-white mb-8">
            Amine EL
            <br />
            KHARRAS
          </h1>

          <h2 className="text-3xl text-slate-400 mb-8">
            Mechanical Engineer • Researcher • Developer
          </h2>

          <p className="text-slate-400 text-xl leading-10 max-w-xl mb-12">
            Passionné par la simulation numérique,
            la fabrication additive,
            l'intelligence artificielle
            et la science des matériaux.
          </p>
          {/* Boutons */}
          <div className="flex gap-6">

            <button className="bg-blue-600 hover:bg-blue-700 transition duration-300 px-8 py-4 rounded-xl text-lg font-semibold shadow-lg shadow-blue-500/30">
              Explorer mes projets
            </button>

            <a
              href="/cv/CV_Amine_ElKharras.pdf"
              download
              className="flex items-center gap-3 px-8 py-4 rounded-xl border border-gray-600 text-white hover:text-blue-400 hover:border-blue-500 hover:bg-blue-500/10 transition duration-300"
            >
              <FileText size={22} className="text-white" />

              <span className="text-white">
                Télécharger mon CV
              </span>
            </a>

          </div>

          {/* Réseaux sociaux */}
          <div className="flex items-center gap-5 mt-8">

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/TON-PROFIL"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition duration-300"
            >
              <FaLinkedin size={22} />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/TON-GITHUB"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            {/* Lichess */}
            <a
              href="https://lichess.org/@/AMINE-Meruem-V1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-orange-500 transition duration-300"
            >
              <SiLichess size={22} />
            </a>

            {/* Gmail */}
            <a
              href="mailto:amine.elkharras@gmail.com?subject=Contact%20depuis%20votre%20portfolio"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-red-500 transition duration-300"
            >
              <SiGmail size={22} />
            </a>

    

          </div>

        </div>

        {/* Image */}

        <div className="relative flex justify-center items-center overflow-hidden">

          <div className="absolute w-[900px] h-[3px] bg-blue-500 rotate-[55deg] shadow-[0_0_30px_#3b82f6]" />

          <div className="absolute w-[650px] h-[2px] bg-cyan-400 rotate-[55deg] translate-x-24 translate-y-16 shadow-[0_0_20px_#60a5fa]" />

          <div className="absolute w-[720px] h-[720px] rounded-full bg-blue-500/20 blur-[170px]" />

          <Image
            src="/images/profile.png"
            alt="Amine EL KHARRAS"
            width={800}
            height={800}
            priority
            className="relative z-20 object-contain w-[760px] max-w-none"
          />

        </div>

      </div>

    </section>
  );
}