import React from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import { Heart, Users, Home as HomeIcon, Shield, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-20 pb-32 sm:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                  Compassionate Care Since 2010
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-tight">
                Dependable Care{" "}
                <span className="text-primary">Residential Care</span>
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed">
                Providing compassionate, professional residential care services
                for seniors and individuals with special needs. We create a
                warm, supportive environment where your loved ones can thrive.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/services"
                  className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition text-center"
                >
                  Explore Our Services
                </Link>
                <Link
                  href="/contact"
                  className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition text-center"
                >
                  Schedule a Tour
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-8 flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="text-accent" size={20} />
                  <span className="text-slate-700">
                    Licensed & Insured
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="text-accent" size={20} />
                  <span className="text-slate-700">24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Right - Logo Visual */}
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-80 h-80">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full drop-shadow-lg"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="160"
                    y="80"
                    width="80"
                    height="240"
                    rx="40"
                    fill="#B8E551"
                  />
                  <rect
                    x="130"
                    y="80"
                    width="80"
                    height="240"
                    rx="40"
                    fill="#1B8A8A"
                    opacity="0.7"
                  />
                  <rect
                    x="80"
                    y="160"
                    width="240"
                    height="80"
                    rx="40"
                    fill="#B8E551"
                  />
                  <path
                    d="M 100 170 Q 200 100, 300 170 Q 200 240, 100 170"
                    fill="#0C4C6B"
                  />
                  <path
                    d="M 120 190 Q 200 130, 280 190 Q 200 250, 120 190"
                    fill="#6DBBB9"
                    opacity="0.8"
                  />
                  <ellipse
                    cx="200"
                    cy="140"
                    rx="60"
                    ry="40"
                    fill="white"
                    opacity="0.3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Choose Dependable Care?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              We combine professional expertise with genuine compassion to
              provide the best possible care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-8 rounded-2xl border border-teal-100 hover:shadow-lg transition">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Heart className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Compassionate Care
              </h3>
              <p className="text-slate-600">
                Our trained caregivers provide personalized attention with
                genuine warmth and professionalism.
              </p>
            </div>

            <div className="bg-gradient-to-br from-lime-50 to-green-50 p-8 rounded-2xl border border-lime-100 hover:shadow-lg transition">
              <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <HomeIcon className="text-accent" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Safe Living Environment
              </h3>
              <p className="text-slate-600">
                Our facilities are designed with safety and accessibility in
                mind.
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-2xl border border-teal-100 hover:shadow-lg transition">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Clock className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                24/7 Support
              </h3>
              <p className="text-slate-600">
                Help is always available—day or night.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Give Your Loved One the Best Care?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Contact us today to schedule a personalized tour.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition"
          >
            Schedule Your Tour
          </Link>
        </div>
      </section>
      <Footer />  
    </div>
  );
}
