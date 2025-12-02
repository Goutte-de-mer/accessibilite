"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const carouselItems = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1623679116710-78b05d2fe2f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2NDQ4ODI5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Optimisez votre flux de travail",
    description:
      "Découvrez comment améliorer votre productivité avec nos outils",
    alt: "Image d'un bureau",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NjQ1NjE4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Collaboration en temps réel",
    description: "Travaillez ensemble de manière plus efficace",
    alt: "Image de personnes en réunion",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFuYWx5dGljcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjQ0OTQ5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Analyses détaillées",
    description: "Suivez vos performances avec des données précises",
    alt: "Image d'un graphique",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1503418895522-46f9804cda40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMG1lZXRpbmclMjByb29tfGVufDF8fHx8MTc2NDU4NTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Réunions productives",
    description: "Organisez et planifiez vos réunions facilement",
    alt: "Image d'une salle de réunion",
  },
];

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(4);

  // Gère le nombre de slides visibles en fonction de la largeur de l'écran
  useEffect(() => {
    const updateSlidesPerView = () => {
      if (typeof window === "undefined") return;
      const width = window.innerWidth;

      if (width < 640) {
        // < sm : 1 slide
        setSlidesPerView(1);
      } else if (width < 1024) {
        // sm à < lg : 2 slides
        setSlidesPerView(2);
      } else {
        // ≥ lg : 4 slides
        setSlidesPerView(4);
      }
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);

    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSlide = (index) => {
    setCurrentSlide(index);
  };
  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="overflow-hidden">
        <div
          id="carousel-slides"
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${
              currentSlide * (100 / slidesPerView)
            }%)`,
          }}
        >
          {carouselItems.map((item) => (
            <div
              key={item.id}
              className="px-3"
              style={{ minWidth: `${100 / slidesPerView}%` }}
            >
              <div className="overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={400}
                  height={200}
                  className="h-48 w-full object-cover"
                />
                <div className="p-5">
                  <p className="mb-2">{item.title}</p>
                  <p className="text-anthracite text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        className="absolute top-1/2 left-0 -ml-5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white shadow-md"
        onClick={() =>
          scrollToSlide(
            (currentSlide - 1 + carouselItems.length) % carouselItems.length,
          )
        }
        aria-label="Slide précédent"
        aria-controls="carousel-slides"
      >
        <ChevronLeft className="h-4 w-4 text-slate-400" />
      </button>
      <button
        className="absolute top-1/2 right-0 -mr-5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white shadow-md"
        onClick={() => scrollToSlide((currentSlide + 1) % carouselItems.length)}
        aria-label="Slide suivant"
        aria-controls="carousel-slides"
      >
        <ChevronRight className="h-4 w-4 text-slate-400" />
      </button>

      <div className="mt-6 flex justify-center gap-2">
        {carouselItems.map((_, index) => (
          <div
            key={index}
            className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${
              currentSlide === index ? "bg-purple-500" : "bg-slate-300"
            }`}
            onClick={() => scrollToSlide(index)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
