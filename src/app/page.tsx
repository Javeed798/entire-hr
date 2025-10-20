"use client";

import Navbar from "@/components/layout/navbar";
import LandingPage from "@/components/sections/landing-page";
export default function Page() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <div className="pt-16">
        <LandingPage />
      </div>
    </div>
  );
}