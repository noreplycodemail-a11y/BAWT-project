import { useEffect, useState } from "react";
import image1 from "../../assets/image-1.jpeg";
import image3 from "../../assets/image-3.jpeg";
import image5 from "../../assets/image-5.jpeg";
import image6 from "../../assets/image-6.jpeg";

const heroSlides = [
  {
    src: image1,
    alt: "Community program participants receiving recognition",
  },
  {
    src: image3,
    alt: "Community members and trainers at a capacity-building event",
  },
  {
    src: image5,
    alt: "Community members taking part in a skills workshop",
  },
  {
    src: image6,
    alt: "Experts leading a community training session",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[calc(100svh-114px)] max-w-7xl items-center px-4 md:grid-cols-[.92fr_1.08fr] md:px-8 lg:px-10">
        <div className="relative z-10 py-6 md:py-5 lg:py-6" data-hero-enter="copy">
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#176f4e]">
            <span className="h-0.5 w-8 bg-[#f2cf45]"></span>
            Inspire · Transform · Empower
          </p>
          <h1 className="max-w-2xl text-3xl font-bold leading-none tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl 2xl:text-7xl">
            Catalyzing sustainable change, <span className="box-decoration-clone bg-gradient-to-r from-[#176f4e] via-[#159266] to-[#75a93d] bg-clip-text text-transparent">empowering communities.</span>
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#596a60] md:text-lg">
            Together for a greener, healthier and more inclusive tomorrow.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a className="group inline-flex items-center gap-3 rounded-full bg-[#f2cf45] px-5 py-3 text-sm font-bold text-[#12392d] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e9bd2d] hover:shadow-lg" href="#about">
              Know more <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
            </a>
            <a className="group text-sm font-semibold text-[#12392d] transition hover:text-[#176f4e]" href="#partner">
              Partner with us <span className="ml-1 inline-block text-[#176f4e] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div
          className="relative min-h-[260px] md:h-[min(76svh,580px)] md:min-h-[350px]"
          data-hero-enter="visual"
          role="region"
          aria-roledescription="carousel"
          aria-label="Community activities"
        >
          <div className="absolute inset-y-0 -right-5 w-[95%] overflow-hidden rounded-l-[48%] border-l-[7px] border-[#f2cf45] sm:-right-8">
            {heroSlides.map((slide, index) => (
              <img
                key={slide.src}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,transform] duration-[5000ms] ease-out motion-reduce:transition-none ${
                  activeSlide === index ? "scale-105 opacity-100" : "scale-100 opacity-0"
                }`}
                src={slide.src}
                alt={slide.alt}
                aria-hidden={activeSlide !== index}
              />
            ))}
            <button
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-lg font-bold text-[#12392d] shadow transition hover:bg-white"
              type="button"
              aria-label="Previous photo"
              onClick={showPreviousSlide}
            >
              ‹
            </button>
            <button
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-lg font-bold text-[#12392d] shadow transition hover:bg-white"
              type="button"
              aria-label="Next photo"
              onClick={showNextSlide}
            >
              ›
            </button>
            <div className="absolute bottom-5 right-5 flex items-center gap-2" aria-label="Choose a photo">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  className={`h-2.5 rounded-full transition-all ${
                    activeSlide === index ? "w-7 bg-[#f2cf45]" : "w-2.5 bg-white/75 hover:bg-white"
                  }`}
                  type="button"
                  aria-label={`Show photo ${index + 1}`}
                  aria-pressed={activeSlide === index}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>
          <div className="gentle-float absolute bottom-5 left-0 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#f2cf45] text-center text-[#12392d] shadow-lg md:-left-5">
            <strong className="text-3xl font-bold leading-none">136</strong>
            <span className="mt-1 text-[9px] font-semibold uppercase leading-tight tracking-wider">Registered<br />trust · 2023</span>
          </div>
        </div>
      </div>
    </section>
  );
}
