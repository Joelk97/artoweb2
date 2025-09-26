// artonextweb/components/ImageCarousel.tsx
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

import lock1 from "../public/images/lock1.png";

const images = [
    lock1,
    lock1,
    lock1,
    lock1
];

export default function ImageCarousel() {
  // Estendi le immagini duplicandole per consentire lo scorrimento continuo
  const extendedImages = [...images, ...images];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  const showArrows = images.length > 3;
  // Numero massimo di step prima di ricominciare: pari alla lunghezza dell'array originale
  const maxIndex = images.length;

  // Funzioni per scorrere manualmente
  const prev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? maxIndex - 1 : prevIndex - 1
    );
  };
  const next = () => {
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  // Scorrimento automatico: chiama next() ogni 5 secondi
  useEffect(() => {
    if (!showArrows) return;
    const timer = setTimeout(next, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, showArrows]);

  // Quando l'indice supera maxIndex, riposizioniamo a 0 senza animazione
  useEffect(() => {
    if (currentIndex >= maxIndex) {
      // attendi il completamento della transizione prima del reset
      const timeout = setTimeout(() => {
        setTransitionEnabled(false);
        setCurrentIndex(0);
        // riabilita la transizione al frame successivo
        requestAnimationFrame(() => setTransitionEnabled(true));
      }, 500); // 500 ms corrispondono a duration-500 di Tailwind
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, maxIndex]);

  return (
    <div className="w-full bg-[#DEE3DB] py-4 flex justify-center items-center relative overflow-hidden">
      <div className="relative w-full max-w-[900px] overflow-hidden">
        {showArrows && (
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 text-5xl text-[#002B22]"
          >
            &#9664;
          </button>
        )}
        <div
          className={`flex ${
            transitionEnabled ? "transition-transform duration-500" : ""
          }`}
          style={{
            transform: `translateX(-${(currentIndex * 100) / 3}%)`,
          }}
        >
          {extendedImages.map((src, idx) => {
            // determina se l'immagine è al centro del gruppo corrente
            const isCenter =
              idx >= currentIndex &&
              idx < currentIndex + 3 &&
              idx === currentIndex + 1;
            return (
              <div
                key={idx}
                className={`flex-shrink-0 w-1/3 h-[150px] relative transition-opacity duration-500 ${
                  isCenter ? "opacity-100" : "opacity-40"
                }`}
              >
                <Image
                  src={src}
                  alt={`carousel-${idx}`}
                  fill
                  className="object-contain object-center"
                />
              </div>
            );
          })}
        </div>
        {showArrows && (
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 text-5xl text-[#002B22]"
          >
            &#9654;
          </button>
        )}
      </div>
    </div>
  );
}