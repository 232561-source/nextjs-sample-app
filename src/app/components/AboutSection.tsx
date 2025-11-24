"use client";

import Image from "next/image";
import aboutData from "@/data/about.json";

const AboutSection = () => {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* LEFT SIDE - IMAGE */}
        <div className="w-full h-full flex justify-center">
          <div className="w-full h-[380px] md:h-[420px] bg-gray-100 rounded-xl overflow-hidden">
            <Image
              src={aboutData.image}
              alt="Travel Image"
              width={600}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT SIDE - TEXT */}
        <div className="w-full">
          <h4 className="text-gray-400 font-semibold uppercase tracking-wide mb-2">
            {aboutData.smallHeading}
          </h4>

          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 leading-snug">
            {aboutData.mainTitle}
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            {aboutData.paragraph1}
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            {aboutData.paragraph2}
          </p>

          <h3 className="text-2xl font-bold text-blue-800 mb-3">
            {aboutData.subHeading}
          </h3>

          <p className="text-gray-700 leading-relaxed">
            <strong>{aboutData.highlight}</strong>
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
