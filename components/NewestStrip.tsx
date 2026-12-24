import Link from "next/link";
import Image from "next/image";
import { Vehicle, categoryIcons } from "../data/vehicles";

/** Mjetet e publikuara së fundi, brenda hero-s. `cars` vjen i renditur nga më i riu. */
export default function NewestStrip({ cars }: { readonly cars: Vehicle[] }) {
  if (cars.length === 0) return null;

  return (
    <div className="relative z-10 w-full pb-6">
      <div className="px-4 sm:px-14 mb-3 flex items-center justify-between">
        <h2 className="text-white font-bold text-base sm:text-lg">Të shtuara së fundi</h2>
        <Link href="/kerko" className="text-green-400 text-sm font-semibold">Shiko të gjitha →</Link>
      </div>
      <ul className="flex gap-3 overflow-x-auto snap-x scroll-px-4 sm:scroll-px-14 px-4 sm:px-14 pb-2">
        {cars.map((car) => (
          <li key={car.id} className="snap-start shrink-0 w-40 sm:w-56">
            <Link href={`/makina/${car.slug ?? car.id}`} className="block h-full bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="relative h-24 sm:h-36 bg-gray-100 flex items-center justify-center">
                {car.image ? (
                  <Image src={car.image} alt={`${car.brand} ${car.model}`} fill sizes="(max-width: 640px) 160px, 224px" className="object-cover" />
                ) : (
                  <span className="text-4xl opacity-40">{categoryIcons[car.category] ?? "🚗"}</span>
                )}
              </div>
              <div className="p-2.5">
                <p className="text-sm font-bold text-gray-900 truncate">{car.brand} {car.model}</p>
                <p className="text-xs text-gray-500">{car.year}</p>
                <p className="text-sm font-extrabold text-green-600">{car.price.toLocaleString()} €</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
