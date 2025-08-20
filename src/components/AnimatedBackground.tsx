import React from "react";
import {
  RiyadhLandmarkIcon,
  PalmTreeIcon,
  MosqueIcon,
  DesertIcon,
} from "./icons";

export const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
      <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float-delayed"></div>
      <div className="absolute -top-40 left-1/2 w-80 h-80 bg-gradient-to-r from-blue-300 to-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float-slow"></div>

      {/* Riyadh-themed decorative elements */}
      <div className="absolute top-32 right-32 opacity-20 text-purple-400">
        <RiyadhLandmarkIcon className="w-24 h-24 animate-pulse" />
      </div>

      <div className="absolute bottom-32 left-32 opacity-20 text-orange-400">
        <MosqueIcon className="w-20 h-20 animate-pulse delay-300" />
      </div>

      <div className="absolute top-1/2 left-16 opacity-15 text-green-400">
        <PalmTreeIcon className="w-16 h-16 animate-bounce-gentle" />
      </div>

      <div className="absolute bottom-20 right-20 opacity-15 text-yellow-400">
        <DesertIcon className="w-28 h-18 animate-pulse delay-500" />
      </div>

      {/* Floating particles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-float opacity-50"></div>
      <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-pink-400 rounded-full animate-float-delayed opacity-40"></div>
      <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-orange-400 rounded-full animate-float-slow opacity-60"></div>

      {/* Geometric shapes */}
      <div className="absolute top-16 left-1/2 w-3 h-3 border border-purple-300 rotate-45 animate-spin-slow opacity-30"></div>
      <div className="absolute bottom-16 left-1/4 w-2 h-2 border border-pink-300 rotate-45 animate-spin-slow opacity-25"></div>

      {/* Islamic pattern inspired elements */}
      <div className="absolute top-48 right-48 opacity-10">
        <svg
          width="60"
          height="60"
          viewBox="0 0 60 60"
          className="text-purple-500"
        >
          <pattern
            id="islamic-pattern"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="2" fill="currentColor" />
            <path
              d="M5 10 L15 10 M10 5 L10 15"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
          <rect width="60" height="60" fill="url(#islamic-pattern)" />
        </svg>
      </div>
    </div>
  );
};

export default AnimatedBackground;
