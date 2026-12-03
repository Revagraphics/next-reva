import React from "react";
import DecorativeUnderline from "../components/DecorativeUnderline";
import GridBg from "../components/GridBg";
import {
  FaGraduationCap,
  FaHeartbeat,
  FaSolarPanel,
  FaFlask,
  FaHandsHelping,
  FaIndustry,
  FaSchool,
  FaCar,
  FaTshirt,
  FaLaptopCode,
  FaPalette,
  FaDraftingCompass,
  FaHotel,
  FaBuilding,
  FaPlaceOfWorship,
  FaCouch,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaSpa,
  FaGem,
  FaTruck,
  FaUtensils,
} from "react-icons/fa";

import ShimmerText from "./ShimmerText";

const sectors = [
  { id: 1, img: FaUtensils, category: "Restaurants", color: "#F97316" },
  { id: 2, img: FaGraduationCap, category: "Education", color: "#3B82F6" },
  { id: 3, img: FaHandsHelping, category: "NGOs", color: "#14B8A6" },
  { id: 4, img: FaSchool, category: "Schools & Institutions", color: "#0EA5E9" },
  { id: 5, img: FaCar, category: "Automobile", color: "#EF4444" },
  { id: 6, img: FaTshirt, category: "Fashion & Apparel", color: "#EC4899" },
  { id: 7, img: FaPalette, category: "Textiles", color: "#A855F7" },
  { id: 8, img: FaDraftingCompass, category: "Architecture", color: "#F59E0B", },
  { id: 9, img: FaSolarPanel, category: "Solar Power", color: "#F59E0B" },
  // { id: 3, img: FaFlask, category: "Science", color: "#8B5CF6" },
  // { id: 5, img: FaIndustry, category: "Chemicals", color: "#22C55E" },
  // { id: 9, img: FaLaptopCode, category: "Technology", color: "#06B6D4" },
  
];

const logos = [
  { id: 1, img: FaHotel, category: "Hotels & Resorts", color: "#2563EB" },
  { id: 2, img: FaHeartbeat, category: "Healthcare", color: "#EF4444" },
  { id: 3, img: FaBuilding, category: "Real Estate", color: "#F59E0B" },
  { id: 4, img: FaPlaceOfWorship, category: "Religious & Cultural Organizations", color: "#8B5CF6",},
  { id: 5, img: FaCouch, category: "Interior Design Firms", color: "#14B8A6" },
  { id: 6, img: FaCalendarAlt, category: "Event Management", color: "#10B981" },
  { id: 7, img: FaChalkboardTeacher, category: "Coaching Institutes", color: "#3B82F6", },
  { id: 8, img: FaIndustry, category: "Manufacturing", color: "#6B7280" },
  { id: 9, img: FaSpa, category: "Salon & Wellness", color: "#EC4899" },
  {id: 10, img: FaGem, category: "Jewellery & Luxury Brands", color: "#FACC15", },
  {id: 11, img: FaTruck, category: "Logistics & Transportation", color: "#06B6D4", },
];

const AllSector = () => {
  const renderCard = (item) => (
    <div
      className="flex items-center gap-4  border border-zinc-100 hover:border-zinc-200 
                    rounded-2xl px-5 py-4 shadow-sm hover:shadow transition-all duration-300 
                    min-w-70 shrink-0"
        style={{ backgroundColor: `${item.color}15` }}
    >
      
      {/* Icon Container - Light colored background */}
      <div
        className="w-11 h-11 rounded-xl flex items-center bg-zinc-100 justify-center shrink-0"
        style={{ border: `2px solid ${item.color}` }}
      >
        <item.img
          className="w-6 h-6"
          style={{
            color: item.color,
            stroke: item.color,
            strokeWidth: 25,
            fill: "none",
          }}
        />
      </div>

      {/* Text */}
      <span className="text-[#1f2733]  text-[15px] leading-tight pr-2">
        {item.category}
      </span>
    </div>
  );

  return (
    <section className=" overflow-hidden py-2 lg:py-2 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-full mx-auto py-2 lg:py-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-bold text-zinc-900">
            <ShimmerText>All Sectors</ShimmerText>
          </h2>
          
          <DecorativeUnderline  
            width="280px"
            className="mt-4 mx-auto"
            centerColor="#3B82F6"
          />
        </div>

        {/* First Marquee - Left to Right */}
        <div className="overflow-hidden mb-6">
          <div className="sector-marquee sector-marquee-forward w-max">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex gap-4 pr-4"
                aria-hidden={group === 1}
              >
                {sectors.map((item) => (
                  <React.Fragment key={`m1-${group}-${item.id}`}>
                    {renderCard(item)}
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Second Marquee - Right to Left */}
        <div className="overflow-hidden">
          <div className="sector-marquee sector-marquee-reverse w-max">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex gap-4 pr-4"
                aria-hidden={group === 1}
              >
                {logos.map((item) => (
                  <React.Fragment key={`m2-${group}-${item.id}`}>
                    {renderCard(item)}
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AllSector;

