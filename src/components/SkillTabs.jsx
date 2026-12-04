"use client";
import Image from "next/image";
import React, { useState, useRef } from "react";

import ShimmerText from "../components/ShimmerText";
import DecorativeUnderline from "../components/DecorativeUnderline";
import GridBg from "../components/GridBg";

/* ---------------- ICONS ---------------- */

import photoshop from "../assets/photoshop.svg";
import Adob from "../assets/ex.svg";
import Invision from "../assets/illustrator.svg";
import figma from "../assets/Figma.svg";
import Indesign from "../assets/indesign.svg";
import Bootstrap from "../assets/bootstrap.svg";
import htm from "../assets/html-5.svg";
import js from "../assets/vuejs.svg";
import css from "../assets/css.svg";
import tailwind from "../assets/tailwindcss.svg";

import mongodb from "../assets/mongodb.svg";
import redis from "../assets/redis.svg";
import mysql from "../assets/mysql.svg";
import oracle from "../assets/PHP.svg";
import express from "../assets/Laravel.svg";
import python from "../assets/python.svg";
import react from "../assets/react-js.svg";
import adobe1 from "../assets/after-effact.png";
import adobe2 from "../assets/premier.svg";
import adobe3 from "../assets/final.png";
import adobe4 from "../assets/Davinci.png";
import node from "../assets/node.svg";
import amazon from "../assets/amazon.svg";

/* ---------------- DATA ---------------- */

const techData = {
  design: [
    { id: 1, title: "Photoshop", icon: photoshop },
    { id: 2, title: "Figma", icon: figma },
    { id: 3, title: "Indesign", icon: Indesign },
    { id: 4, title: "Adobe XD", icon: Adob },
    { id: 5, title: "Illustrator", icon: Invision },
  ],

  frontend: [
    { id: 1, title: "React", icon: react },
    { id: 2, title: "Tailwind", icon: tailwind },
    { id: 3, title: "HTML", icon: htm },
    { id: 4, title: "CSS", icon: css },
    { id: 5, title: "Bootstrap", icon: Bootstrap },
    { id: 6, title: "JavaScript", icon: js },
  ],

  backend: [
    { id: 1, title: "Python", icon: python },
    { id: 2, title: "Cordinator", icon: redis },
    { id: 3, title: "NodeJs", icon: node },
    { id: 4, title: "MongoDB", icon: mongodb },
    { id: 5, title: "Laravel", icon: express },
    { id: 6, title: "MySQL", icon: mysql },
    { id: 7, title: "PHP", icon: oracle },
    { id: 8, title: "AWS", icon: amazon },
  ],

  video: [
    { id: 1, title: "Adobe After Effect", icon: adobe1 },
    { id: 2, title: "Adobe Premire Pro", icon: adobe2 },
    { id: 3, title: "Final Cut", icon: adobe3 },
    { id: 4, title: "Davinci Resolve", icon: adobe4 },
  ],
};

const tabs = [
  { key: "design", name: "Design" },
  { key: "frontend", name: "Frontend" },
  { key: "backend", name: "Backend" },
  { key: "video", name: "Video" },
];

/* ---------------- COMPONENT ---------------- */

export default function SkillsTabs() {
  const [activeTab, setActiveTab] = useState("frontend");
  const gridRef = useRef(null);

  return (
    <section className="h-auto w-full bg-linear-to-b from-gray-50 to-white">
      <GridBg gridSize={80} lineColor="#f5f1ed" bgColor="#fff">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          {/* ---------------- HEADING ---------------- */}

          <div className="mb-14 text-center">
            {/* <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 sm:text-base">
              We leverage modern technologies to build scalable,
              high-performance digital experiences.
            </p> */}
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              <ShimmerText>Technologies</ShimmerText> We <span>Work With</span>
            </h2>
            <DecorativeUnderline
              width="240px"
              className="mx-auto mt-4"
              centerColor="#3B82F6"
            />
          </div>

          {/* ---------------- TABS ---------------- */}

          <div className="mb-12 flex justify-center">
            <div className="scrollbar-hide flex gap-2 overflow-x-auto rounded-2xl border border-gray-100 bg-white p-2 shadow-xs">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-xl px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm ${
                    activeTab === tab.key
                      ? "bg-[#ff6726] text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          {/* ---------------- GRID ---------------- */}

          <div
            ref={gridRef}
            className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-6"
          >
            {techData[activeTab].map((item) => (
              <div
                key={item.id}
                className="tech-card group flex min-w-0 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gray-200 hover:shadow-lg sm:min-w-41.25 sm:rounded-3xl sm:p-6"
              >
                <div className="mb-3 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-gray-100 bg-gray-50/70 transition-colors duration-300 group-hover:bg-orange-50/80 sm:mb-4 sm:h-20 sm:w-20">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
                  />
                </div>

                <p className="text-sm font-semibold text-gray-800 sm:text-base">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </GridBg>
    </section>
  );
}
