import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section className="relative flex h-96 items-center justify-center overflow-hidden bg-linear-to-br from-purple-50 to-pink-50 sm:h-[500px]">
      <div className="absolute inset-0 bg-[url(https://images.unsplash.com/photo-1737868131532-0efce8062b43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwbGFwdG9wfGVufDF8fHx8MTc2NDU2MjAxNHww&ixlib=rb-4.1.0&q=80&w=1080)] bg-cover bg-center opacity-20"></div>
      <div className="relative z-10 max-w-3xl px-8 text-center">
        <h1 className="mb-4">Transformez votre façon de travailler</h1>

        <p className="text-anthracite mb-8 text-sm sm:text-lg">
          Découvrez une plateforme innovante qui révolutionne la gestion de vos
          projets et optimise votre productivité
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="cursor-pointer rounded-full bg-linear-to-r from-purple-500 to-pink-500 px-6 py-3 text-sm text-white transition-shadow hover:shadow-lg sm:px-8 sm:text-base">
            Commencer
          </button>
          <Link href={"#"} className="cursor-pointer text-sm underline">
            En savoir plus
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
