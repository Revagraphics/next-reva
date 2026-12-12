"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import bali from "../assets/bali.jpg";
import dhruv from "../assets/dhruv.jpg";
import yashpal from "../assets/yashpal.jpg";
import ShimmerText from "../components/ShimmerText";
import DecorativeUnderline from "../components/DecorativeUnderline";
import GridBg from "../components/GridBg";

// Add more reviews here (5 gives the full fan look). `role` is optional.
const reviews = [
  {
    id: 1,
    text: "Reva Graphics is truly the best place to go for website designing, and my personal experience working with them has been nothing short of fantastic. They are so cool, calm, and thoroughly professional with their work, and genuinely the best in the industry. From the initial concept to the final launch, they understood exactly what we needed. Just want to say a huge thanks to both Neel and Vikas for putting in the effort and making such a beautiful, user-friendly website for our studio.",
    name: "Mr. Baliyogeshwar Prajapati",
    role: "Bali Dance Studio",
    img: bali,
  },
  {
    id: 2,
    text: "I got a complete dynamic website designed and developed through Reva Graphics, and I am thoroughly satisfied with the end product. Building a custom site can be stressful, but I found Mr. Neel to be extremely responsive, patient, and helpful at every single stage of the process. He translated our requirements seamlessly and delivered a fast, modern website that exceeded our expectations.",
    name: "Dhruv Bhadoriya",
    role: "",
    img: dhruv,
  },
  {
    id: 3,
    text: "The designing and digital marketing work executed by the Reva Graphics team for my company has delivered truly excellent performance. Their creative approach and strategic execution have made a noticeable difference in our brand's online visibility and engagement. A sincere thanks to your entire dedicated team for the consistent support—best wishes to Reva Graphics for continued success!",
    name: "Yashpaal Soni",
    role: "",
    img: yashpal,
  },
];

export default function ReviewCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = reviews.length;

  const next = useCallback(() => setActive((a) => (a + 1) % total), [total]);
  const prev = useCallback(
    () => setActive((a) => (a - 1 + total) % total),
    [total],
  );

  // Auto-play (pauses while hovering the fan)
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(next, 6500);
    return () => clearInterval(interval);
  }, [next, paused]);

  return (
    <div className="px-4 sm:px-6">
      <style>{`
        .review-fan-card {
          transform: translateX(var(--fan-x)) translateY(var(--fan-y))
            rotate(var(--fan-rotation)) scale(var(--fan-scale));
        }
        @media (max-width: 639px) {
          .review-fan-card {
            transform: translateX(var(--fan-x-mobile)) translateY(var(--fan-y-mobile))
              rotate(var(--fan-rotation-mobile)) scale(var(--fan-scale));
          }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .review-fan-card {
            transform: translateX(var(--fan-x-tablet)) translateY(var(--fan-y-tablet))
              rotate(var(--fan-rotation-tablet)) scale(var(--fan-scale));
          }
        }
      `}</style>

      <GridBg gridSize={80} lineColor="#F0EDE8" bgColor="#fff">
        <div className="max-w-5xl mx-auto py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <h2 className="text-3xl z-60 sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            What Our Prestigious <ShimmerText>Clients</ShimmerText> Say...
            </h2>
            <DecorativeUnderline
              width="360px"
              className="mt-8 lg:mt-8 mx-auto md:w-[320px]"
              centerColor="#3B82F6"
            />
          </div>

          {/* Fan Cards */}
          <div
            className="flex justify-center overflow-hidden px-4 pt-8 pb-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative w-65 sm:w-[320px] xl:w-95 h-105 sm:h-115 xl:h-120">
              {reviews.map((t, i) => {
                let offset = i - active;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const isVisible = Math.abs(offset) <= 2;

                return (
                  <div
                    key={t.id}
                    onClick={() => setActive(i)}
                    className="review-fan-card absolute w-full h-full cursor-pointer flex items-end"
                    style={{
                      transformOrigin: "bottom center",
                      "--fan-x": `${offset * 80}px`,
                      "--fan-y": `${Math.abs(offset) * -25}px`,
                      "--fan-rotation": `${offset * 12}deg`,
                      "--fan-x-mobile": `${offset * 24}px`,
                      "--fan-y-mobile": `${Math.abs(offset) * -12}px`,
                      "--fan-rotation-mobile": `${offset * 6}deg`,
                      "--fan-x-tablet": `${offset * 52}px`,
                      "--fan-y-tablet": `${Math.abs(offset) * -18}px`,
                      "--fan-rotation-tablet": `${offset * 9}deg`,
                      "--fan-scale": offset === 0 ? 1 : 0.9,
                      transition:
                        "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                      zIndex: 100 - Math.abs(offset),
                      opacity: isVisible ? 1 : 0,
                      pointerEvents: isVisible ? "auto" : "none",
                    }}
                  >
                    {/* CARD */}
                    <div className="bg-white/10 backdrop-blur-[20px] rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-lg border border-zinc-100 h-full w-full flex flex-col justify-between hover:shadow-2xl transition">
                      <div>
                        <div className="text-4xl sm:text-5xl text-orange-200 mb-3">
                          “
                        </div>
                        <p className="text-zinc-700 text-xs sm:text-sm lg:text-[15px] leading-relaxed">
                          {t.text}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4 mt-6">
                        <Image
                          src={t.img}
                          alt={t.name}
                          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl object-cover"
                        />
                        <div>
                          <h5 className="font-semibold text-sm sm:text-base text-zinc-900">
                            {t.name}
                          </h5>
                          {t.role && (
                            <p className="text-orange-500 text-xs sm:text-sm">
                              {t.role}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Arrow Buttons */}
          <div className="flex justify-center gap-6 mt-4 md:mt-6">
            <button
              onClick={prev}
              aria-label="Previous review"
              className="w-12 h-12 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-white flex items-center justify-center text-xl transition-all active:scale-95 shadow-sm"
            >
              ←
            </button>
            <button
              onClick={next}
              aria-label="Next review"
              className="w-12 h-12 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-white flex items-center justify-center text-xl transition-all active:scale-95 shadow-sm"
            >
              →
            </button>
          </div>
        </div>
      </GridBg>
    </div>
  );
}