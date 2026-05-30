import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    id: 1,
    title: "ELEVATE YOUR GAME",
    subtitle: "Up to 25% off on high-performance running series.",
    bg: "bg-gradient-to-r from-slate-900 to-indigo-950",
    tag: "Limited Time Offer"
  },
  {
    id: 2,
    title: "STREET CLASSICS REBORN",
    subtitle: "Explore timeless profiles built for everyday comfort.",
    bg: "bg-gradient-to-r from-slate-900 to-amber-950",
    tag: "New Arrivals"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mb-6 rounded-lg overflow-hidden shadow-sm border border-slate-800">
      {/* Slider Viewport */}
      <div className="h-48 sm:h-60 w-full relative transition-all duration-500">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 p-6 sm:p-8 flex flex-col justify-center text-white ${slide.bg} transition-opacity duration-700 ease-in-out ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <span className="text-[10px] font-black tracking-widest text-amber-400 uppercase bg-amber-400/10 px-2.5 py-1 rounded self-start mb-2">
              {slide.tag}
            </span>
            <h2 className="text-xl sm:text-3xl font-black tracking-tight max-w-md sm:max-w-lg leading-tight">
              {slide.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-sm sm:max-w-md font-medium">
              {slide.subtitle}
            </p>
          </div>
        ))}
      </div>

      {/* Manual Slide Dot Navigation */}
      <div className="absolute bottom-3 right-4 z-20 flex gap-1.5">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === current ? "w-4 bg-amber-400" : "w-1.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
