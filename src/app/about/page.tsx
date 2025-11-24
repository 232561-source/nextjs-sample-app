"use client";

import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <main className="max-w-6xl mx-auto p-4">
        <section id="about">
          <AboutSection />
        </section>
      </main>

      {/* FULL WIDTH FOOTER */}
      <Footer />
    </>
  );
}
