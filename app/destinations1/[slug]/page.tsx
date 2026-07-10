import Link from "next/link";

const destinations = {
  goa: {
    name: "Goa",
    image: "/images/goa.jpg",
    price: "₹12,999",
    duration: "3 Days / 2 Nights",
    rating: "4.8",
    description:
      "Experience golden beaches, vibrant nightlife, Portuguese heritage and exciting coastal adventures across Goa.",
    places: [
      "Baga Beach",
      "Calangute Beach",
      "Fort Aguada",
      "Basilica of Bom Jesus",
      "Anjuna Beach",
      "Dudhsagar Falls",
    ],
    reviews: [
      {
        name: "Arjun",
        rating: "5.0",
        review:
          "Baga Beach was amazing. The complete Goa package was perfectly planned.",
      },
      {
        name: "Priya",
        rating: "4.8",
        review:
          "The beaches and nightlife were fantastic. Our hotel was very comfortable.",
      },
      {
        name: "Rahul",
        rating: "4.9",
        review:
          "Fort Aguada and Calangute Beach were definitely the highlights of my trip.",
      },
      {
        name: "Sneha",
        rating: "5.0",
        review:
          "Dudhsagar Falls was absolutely beautiful. I loved the complete experience.",
      },
      {
        name: "Karthik",
        rating: "4.7",
        review:
          "Great beach experience with excellent travel support throughout our journey.",
      },
      {
        name: "Divya",
        rating: "4.9",
        review:
          "Anjuna Beach was beautiful and the complete itinerary was well organized.",
      },
      {
        name: "Vijay",
        rating: "4.8",
        review:
          "A memorable Goa vacation. The sightseeing and beach experience were excellent.",
      },
    ],
  },

  manali: {
    name: "Manali",
    image: "/images/manali.jpg",
    price: "₹15,999",
    duration: "5 Days / 4 Nights",
    rating: "4.9",
    description:
      "Discover snow-covered mountains, breathtaking valleys and unforgettable adventure experiences in Manali.",
    places: [
      "Solang Valley",
      "Rohtang Pass",
      "Hidimba Temple",
      "Mall Road",
      "Manu Temple",
      "Vashisht Hot Springs",
    ],
    reviews: [
      {
        name: "Aakash",
        rating: "5.0",
        review:
          "Solang Valley was breathtaking. The snow activities were the best part.",
      },
      {
        name: "Meena",
        rating: "4.9",
        review:
          "Beautiful mountain views and a very comfortable stay throughout the trip.",
      },
      {
        name: "Sanjay",
        rating: "4.8",
        review:
          "Rohtang Pass was unforgettable. The itinerary was planned extremely well.",
      },
      {
        name: "Anjali",
        rating: "5.0",
        review:
          "The peaceful atmosphere and beautiful mountains made this trip memorable.",
      },
      {
        name: "Naveen",
        rating: "4.9",
        review:
          "The adventure activities at Solang Valley were exciting and well organized.",
      },
      {
        name: "Keerthi",
        rating: "4.8",
        review:
          "Mall Road and Hidimba Temple were wonderful places to explore.",
      },
      {
        name: "Surya",
        rating: "5.0",
        review:
          "A perfect mountain vacation. Manali was more beautiful than I expected.",
      },
    ],
  },

  ooty: {
    name: "Ooty",
    image: "/images/ooty.jpg",
    price: "₹8,999",
    duration: "2 Days / 1 Night",
    rating: "4.7",
    description:
      "Escape into misty hills, green tea plantations and peaceful landscapes in the beautiful Queen of Hill Stations.",
    places: [
      "Ooty Lake",
      "Botanical Garden",
      "Doddabetta Peak",
      "Tea Museum",
      "Rose Garden",
      "Pykara Waterfalls",
    ],
    reviews: [
      {
        name: "Harini",
        rating: "4.8",
        review:
          "The misty weather and tea plantations made the trip incredibly relaxing.",
      },
      {
        name: "Madhan",
        rating: "4.7",
        review:
          "Ooty Lake was peaceful and the package covered all the important places.",
      },
      {
        name: "Deepak",
        rating: "4.9",
        review:
          "The view from Doddabetta Peak was incredible. I really enjoyed this trip.",
      },
      {
        name: "Lavanya",
        rating: "4.8",
        review:
          "The Botanical Garden and Rose Garden were absolutely beautiful.",
      },
      {
        name: "Praveen",
        rating: "4.6",
        review:
          "A peaceful hill station package with good hotels and sightseeing.",
      },
      {
        name: "Swetha",
        rating: "4.9",
        review:
          "Pykara Waterfalls was my favourite place. The journey was memorable.",
      },
      {
        name: "Ajay",
        rating: "4.7",
        review:
          "The cool climate and tea estates made this a perfect short vacation.",
      },
    ],
  },
};

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const destination =
    destinations[slug as keyof typeof destinations];

  if (!destination) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <h1 className="text-4xl font-bold text-slate-900">
          Destination Not Found
        </h1>
      </main>
    );
  }

  return (
    <main
      className="
        min-h-screen
        overflow-x-hidden
        bg-cover
        bg-center
        bg-fixed
        bg-no-repeat
      "
      style={{
        backgroundImage: "url('/images/goa-bg.jpg')",
      }}
    >
      <div className="min-h-screen bg-slate-950/35">
        <div
          style={{
            width: "100%",
            maxWidth: "1500px",
            margin: "0 auto",
            padding: "90px 40px 70px",
            boxSizing: "border-box",
          }}
        >
          {/* MAIN PACKAGE CARD */}

          <section
            style={{
              display: "grid",
              gridTemplateColumns: "48% 52%",
              minHeight: "610px",
              width: "100%",
              borderRadius: "28px",
              overflow: "hidden",
            }}
            className="
              border
              border-white/40
              bg-white/25
              backdrop-blur-2xl
              shadow-[0_25px_80px_rgba(15,23,42,0.30)]
            "
          >
            {/* LEFT IMAGE */}

            <div
              style={{
                position: "relative",
                width: "100%",
                minHeight: "610px",
                overflow: "hidden",
              }}
            >
              <img
                src={destination.image}
                alt={destination.name}
                style={{
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  inset: 0,
                  objectFit: "cover",
                  display: "block",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(2,6,23,0.92) 0%, rgba(2,6,23,0.25) 55%, rgba(2,6,23,0.03) 100%)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  left: "45px",
                  right: "45px",
                  bottom: "45px",
                }}
              >
                <p className="text-sm font-semibold uppercase tracking-[3px] text-white/80">
                  Travel Buddy Package
                </p>

                <h1 className="mt-2 text-5xl font-bold text-white">
                  {destination.name}
                </h1>

                <div className="mt-5 flex gap-3">
                  <span className="rounded-full border border-white/40 bg-black/30 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xl">
                    {destination.duration}
                  </span>

                  <span className="rounded-full border border-white/40 bg-black/30 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xl">
                    ⭐ {destination.rating}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT DETAILS */}

            <div
              style={{
                width: "100%",
                minHeight: "610px",
                padding: "48px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold uppercase tracking-[3px] text-cyan-800">
                  Featured Package
                </p>

                <span className="text-xl font-semibold text-amber-500">
                  ⭐ {destination.rating}
                </span>
              </div>

              <h2 className="mt-3 text-5xl font-bold text-slate-950">
                Explore {destination.name}
              </h2>

              <p className="mt-4 max-w-2xl text-lg font-medium leading-8 text-slate-800">
                {destination.description}
              </p>

              {/* PLACES */}

              <div className="mt-7">
                <h3 className="text-2xl font-bold text-slate-950">
                  Places Covered
                </h3>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "14px",
                    marginTop: "20px",
                  }}
                >
                  {destination.places.map((place) => (
                    <div
                      key={place}
                      style={{
                        minHeight: "62px",
                        display: "flex",
                        alignItems: "center",
                        padding: "12px 20px",
                        boxSizing: "border-box",
                        borderRadius: "18px",
                      }}
                      className="
                        border
                        border-white/60
                        bg-white/30
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:scale-[1.02]
                        hover:bg-white/45
                      "
                    >
                      <span
                        style={{
                          width: "34px",
                          height: "34px",
                          minWidth: "34px",
                          marginRight: "16px",
                        }}
                        className="
                          flex
                          items-center
                          justify-center
                          rounded-full
                          bg-slate-950
                          text-base
                          font-bold
                          text-white
                        "
                      >
                        ✓
                      </span>

                      <span className="text-base font-bold text-slate-950">
                        {place}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* PACKAGE INFO */}

              <div
                style={{
                  marginTop: "28px",
                  minHeight: "105px",
                  padding: "22px 28px",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderRadius: "20px",
                }}
                className="
                  border
                  border-white/60
                  bg-white/35
                  backdrop-blur-xl
                "
              >
                <div>
                  <p className="text-sm font-semibold text-cyan-900">
                    Package Duration
                  </p>

                  <p className="mt-2 text-xl font-bold text-slate-950">
                    {destination.duration}
                  </p>
                </div>

                <div className="h-14 w-px bg-slate-700/30" />

                <div className="text-right">
                  <p className="text-sm font-semibold text-cyan-900">
                    Starting From
                  </p>

                  <p className="mt-1 text-4xl font-extrabold text-cyan-800">
                    {destination.price}
                  </p>
                </div>
              </div>

              {/* BUTTONS */}

              <div
                style={{
                  marginTop: "34px",
                  display: "flex",
                  alignItems: "center",
                  gap: "36px",
                }}
              >
                <button
                  style={{
                    minWidth: "245px",
                    height: "64px",
                    padding: "0 35px",
                    whiteSpace: "nowrap",
                    borderRadius: "18px",
                  }}
                  className="
                    group/button
                    relative
                    overflow-hidden
                    bg-slate-950
                    text-lg
                    font-semibold
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                    hover:bg-slate-800
                  "
                >
                  <span className="relative z-20">
                    Book This Package
                  </span>

                  <div
                    className="
                      absolute
                      -left-1/2
                      top-0
                      h-full
                      w-1/3
                      rotate-12
                      bg-gradient-to-r
                      from-transparent
                      via-white/60
                      to-transparent
                      opacity-0
                      transition-all
                      duration-700
                      group-hover/button:left-[120%]
                      group-hover/button:opacity-100
                    "
                  />
                </button>

                <Link
                  href="/"
                  style={{
                    minWidth: "145px",
                    height: "64px",
                    padding: "0 35px",
                    whiteSpace: "nowrap",
                    borderRadius: "18px",
                  }}
                  className="
                    flex
                    items-center
                    justify-center
                    border
                    border-white/70
                    bg-white/35
                    text-lg
                    font-bold
                    text-slate-950
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                    hover:bg-white/55
                  "
                >
                  Back
                </Link>
              </div>
            </div>
          </section>

          {/* REVIEWS */}

          <section style={{ marginTop: "70px" }}>
            <div>
              <p className="text-sm font-bold uppercase tracking-[3px] text-cyan-200">
                Traveller Stories
              </p>

              <h2 className="mt-3 text-4xl font-bold text-white drop-shadow-lg">
                What people say about {destination.name}
              </h2>

              <p className="mt-3 text-lg font-medium text-white/90 drop-shadow-md">
                Real experiences from travellers who explored{" "}
                {destination.name}.
              </p>
            </div>

            <div
              style={{
                width: "100%",
                overflow: "hidden",
                paddingTop: "35px",
                paddingBottom: "35px",
              }}
            >
              <div className="review-auto-slider">
                {[
                  ...destination.reviews,
                  ...destination.reviews,
                ].map((review, index) => (
                  <article
                    key={`${review.name}-${index}`}
                    style={{
                      width: "370px",
                      minWidth: "370px",
                      minHeight: "285px",
                      padding: "28px",
                      boxSizing: "border-box",
                      borderRadius: "22px",
                    }}
                    className="
                      border
                      border-white/40
                      bg-slate-950/65
                      backdrop-blur-2xl
                      shadow-[0_20px_50px_rgba(15,23,42,0.30)]
                      transition-all
                      duration-300
                      hover:-translate-y-2
                      hover:bg-slate-950/75
                    "
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          style={{
                            width: "56px",
                            height: "56px",
                            minWidth: "56px",
                          }}
                          className="
                            flex
                            items-center
                            justify-center
                            rounded-full
                            bg-white
                            text-xl
                            font-bold
                            text-slate-950
                            shadow-lg
                          "
                        >
                          {review.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-white">
                            {review.name}
                          </h3>

                          <p className="mt-1 text-sm font-medium text-slate-200">
                            Verified Traveller
                          </p>
                        </div>
                      </div>

                      <span className="font-semibold text-amber-400">
                        ⭐ {review.rating}
                      </span>
                    </div>

                    <p className="mt-7 min-h-[110px] text-lg font-medium leading-7 text-slate-100">
                      “{review.review}”
                    </p>

                    <div className="mt-5 h-px bg-white/20" />

                    <p className="mt-5 text-sm font-semibold text-cyan-200">
                      Travel Buddy Verified ✓
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <style>{`
        .review-auto-slider {
          display: flex;
          width: max-content;
          gap: 24px;
          padding-left: 12px;
          animation: reviewMove 40s linear infinite;
          will-change: transform;
        }

        .review-auto-slider:hover {
          animation-play-state: paused;
        }

        @keyframes reviewMove {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(calc(-50% - 12px));
          }
        }

        html,
        body {
          overflow-x: hidden;
        }
      `}</style>
    </main>
  );
}