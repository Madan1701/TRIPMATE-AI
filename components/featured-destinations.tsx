import Link from "next/link";
export default function FeaturedDestinations() {
  const destinations = [
    {
      name: "Goa",
      image: "/images/goa.jpg",
      price: "₹12,999",
      duration: "3 Days",
      rating: "4.8",
    },
    {
      name: "Manali",
      image: "/images/manali.jpg",
      price: "₹15,999",
      duration: "5 Days",
      rating: "4.9",
    },
    {
      name: "Ooty",
      image: "/images/ooty.jpg",
      price: "₹8,999",
      duration: "2 Days",
      rating: "4.7",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#dff6ff] via-[#eef9ff] to-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-3 text-4xl font-bold text-slate-900">
          Popular Destinations
        </h2>

        <p className="mb-10 text-slate-600">
          Explore trending destinations curated for your next adventure.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {destinations.map((place) => (
            <div
              key={place.name}
              className="
                group relative overflow-hidden
                rounded-[2rem]
                border border-white/30
                bg-white/15
                backdrop-blur-[30px]
                shadow-[0_8px_32px_rgba(31,38,135,0.15)]
                transition-all duration-500
                hover:scale-[1.03]
                hover:shadow-[0_20px_50px_rgba(255,255,255,0.25)]
              "
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-56 w-full object-cover"
              />

              <div className="relative z-10 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-slate-900">
                    {place.name}
                  </h3>

                  <span className="text-amber-500">
                    ⭐ {place.rating}
                  </span>
                </div>

                <p className="mt-2 text-slate-600">
                  {place.duration}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-cyan-700">
                    {place.price}
                  </span>

                  {/* View Button */}
                  <Link
  href={`/destinations1/${place.name.toLowerCase()}`}
  className="
    group/button relative overflow-hidden
    rounded-full bg-slate-900 px-5 py-2
    text-white font-medium
    shadow-lg
    transition-all duration-500 ease-out
    hover:scale-110
    hover:bg-slate-800
    hover:shadow-[0_10px_30px_rgba(15,23,42,0.5)]
  "
>
  <span className="relative z-20">
    View
  </span>

  <div
    className="
      absolute inset-0 rounded-full
      bg-gradient-to-b
      from-white/20
      via-white/5
      to-transparent
      opacity-0
      transition-opacity duration-500
      group-hover/button:opacity-100
    "
  />

  <div
    className="
      absolute -left-1/2 top-0
      h-full w-1/3
      rotate-12
      bg-gradient-to-r
      from-transparent
      via-white/60
      to-transparent
      opacity-0
      transition-all duration-700
      group-hover/button:left-[120%]
      group-hover/button:opacity-100
    "
  />
</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}