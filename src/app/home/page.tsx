"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/AuthProvider";


import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import Footer from "../components/Footer";

export default function HomePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  if (loading || !user) return <p>Loading...</p>;

  return (
    <main className="w-full">
      <section id="home"><HeroSection /></section>
      <section id="about" className="mt-20"><AboutSection /></section>
      <section id="services" className="mt-20"><ServicesSection /></section>
      <footer id="contact" className="mt-20"><Footer /></footer>
    </main>
  );
}
