"use client";

import heroDataJson from "@/data/hero.json";

const HeroSection = () => {
  const heroData = heroDataJson;

  return (
    <section
      id={heroData.id}
      className="relative w-full flex items-center justify-center h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('${heroData.background.image}')`,
      }}
    >
      {/* Dark Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
      ></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        <h1
          className={`${
            heroData.heading.fontSizes.sm
          } sm:${heroData.heading.fontSizes.md} md:${
            heroData.heading.fontSizes.lg
          } lg:${heroData.heading.fontSizes.xl} ${heroData.heading.fontWeight} mb-4 text-white`}
        >
          {heroData.heading.text}
        </h1>
        <p
          className={`${
            heroData.subheading.fontSizes.sm
          } sm:${heroData.subheading.fontSizes.md} md:${
            heroData.subheading.fontSizes.lg
          } lg:${heroData.subheading.fontSizes.xl} mb-6 max-w-2xl text-white`}
        >
          {heroData.subheading.text}
        </p>
        <button
          className={`${heroData.button.bgColor} ${heroData.button.textColor} ${heroData.button.padding} ${heroData.button.rounded} ${heroData.button.fontWeight} ${heroData.button.shadow} ${heroData.button.hoverBg} ${heroData.button.hoverShadow} ${heroData.button.transition}`}
        >
          {heroData.button.text}
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
