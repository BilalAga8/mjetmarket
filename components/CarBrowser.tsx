"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Vehicle, Category, categoryIcons } from "../data/vehicles";
import CarCard from "./CarCard";

import FeaturedCar from "./FeaturedCar";
import NewsletterSection from "./NewsletterSection";

const NEW_SINCE = Date.parse("2026-12-24T00:00:00+01:00");

export default function CarBrowser({ cars }: { readonly cars: Vehicle[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [fuel, setFuel] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState<Category | "Të gjitha">("Të gjitha");
  const [maxPrice, setMaxPrice] = useState("");
  const [advanced, setAdvanced] = useState(false);

  const fuels = useMemo(() => [...new Set(cars.map((c) => c.fuel))], [cars]);
  const years = useMemo(() => [...new Set(cars.map((c) => c.year))].sort((a, b) => b - a), [cars]);

  // Mjetet e regjistruara nga NEW_SINCE e tutje (më i riu i pari), pastaj "Makina e Javës".
  const spotlight = useMemo(() => {
    const fresh = cars.filter((c) => c.created_at && Date.parse(c.created_at) >= NEW_SINCE).slice(0, 10);
    const week = cars.find((c) => c.featured && !fresh.some((f) => f.id === c.id));
    return week ? [...fresh, week] : fresh;
  }, [cars]);

  function handleSearch() {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (fuel) params.set("fuel", fuel);
    if (year) params.set("year", year);
    if (maxPrice) params.set("maxPrice", maxPrice);
    router.push(`/kerko?${params.toString()}`);
  }

  const selectClass =
    "bg-white text-gray-800 text-sm font-medium rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 cursor-pointer w-full";

  return (
    <>
      {/* Hero */}
      <section className="relative flex flex-col justify-end">
        <Image
          src="/hero.jpg"
          alt="Hero makina"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto w-full px-4 pb-8 pt-24 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 leading-tight tracking-tight">
            Gjej makinën e ëndrrave tënde
          </h1>
          <p className="text-gray-300 text-sm md:text-base mb-6">
            Mijëra oferta makinash në Shqipëri — blej dhe shit me besim
          </p>

          {/* Search bar — row në desktop, kolonë në mobile */}
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Kërko p.sh. Audi A7, BMW..."
              className="flex-1 bg-white text-gray-800 text-sm font-medium rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 shadow-lg"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSearch}
                className="flex-1 sm:flex-none bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200 whitespace-nowrap shadow-lg"
              >
                Search
              </button>
              <button
                onClick={() => setAdvanced((v) => !v)}
                className={`flex-1 sm:flex-none border-2 font-semibold px-4 py-3 rounded-xl transition-colors duration-200 text-sm shadow-lg ${
                  advanced
                    ? "border-green-500 text-green-400 bg-green-500/10"
                    : "border-white/30 text-white hover:border-white/60 bg-white/10"
                }`}
              >
                Advanced {advanced ? "▲" : "▼"}
              </button>
            </div>
          </div>

          {advanced && (
            <div className="mt-3 bg-black/70 backdrop-blur-sm rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-left">
              <div>
                <label htmlFor="filter-fuel" className="text-xs text-gray-300 mb-1 block">Karburanti</label>
                <select id="filter-fuel" className={selectClass} value={fuel} onChange={(e) => setFuel(e.target.value)}>
                  <option value="">Të gjitha</option>
                  {fuels.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="filter-year" className="text-xs text-gray-300 mb-1 block">Viti</label>
                <select id="filter-year" className={selectClass} value={year} onChange={(e) => setYear(e.target.value)}>
                  <option value="">Të gjithë vitet</option>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="filter-price" className="text-xs text-gray-300 mb-1 block">Çmimi max (€)</label>
                <select id="filter-price" className={selectClass} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
                  <option value="">Pa limit</option>
                  <option value="10000">10,000 €</option>
                  <option value="15000">15,000 €</option>
                  <option value="20000">20,000 €</option>
                  <option value="25000">25,000 €</option>
                  <option value="30000">30,000 €</option>
                </select>
              </div>
              <div>
                <label htmlFor="filter-exchange" className="text-xs text-gray-300 mb-1 block">Ndrrim</label>
                <select id="filter-exchange" className={selectClass}>
                  <option value="">Të gjitha</option>
                  <option value="po">Ndrrohet</option>
                  <option value="apartament">Me Apartament</option>
                  <option value="makine-madhe">Me Makinë të Madhe</option>
                  <option value="tjeter">Me Tjetër</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mjetet e reja, pastaj Makina e Javës */}
      <FeaturedCar cars={spotlight} />

      {/* Kategoritë */}
      <div className="px-4 sm:px-14 pt-8 pb-2">
        <div className="flex items-center gap-2 flex-wrap">
          {(["Të gjitha", "Makinë", "Kamion", "Motor", "Varkë", "Trailer", "Tjetër"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-200 ${
                category === cat
                  ? "bg-green-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Oferta */}
      <div className="px-4 sm:px-14 py-6">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Oferta Speciale</h2>
          <span className="h-px flex-1 bg-gray-200" />
          <span className="text-sm text-gray-400">★ Të sponsorizuara</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {cars
            .filter((v) => category === "Të gjitha" || v.category === category)
            .map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
        </div>
      </div>

      <div className="px-4 sm:px-14 pb-8">
        <Link href="/akademia" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gray-900 text-white px-5 py-5 hover:bg-gray-800 transition-colors">
          <span>
            <span className="block text-lg font-extrabold">Shiko motorin nga brenda, në 3D</span>
            <span className="block text-sm text-gray-300">Akademia MjetMarket: mëso çfarë të kontrollosh para se të blesh.</span>
          </span>
          <span className="rounded-xl bg-green-500 text-green-950 text-sm font-bold px-4 py-2.5">Provoje falas</span>
        </Link>
      </div>

      <NewsletterSection />

    </>
  );
}
