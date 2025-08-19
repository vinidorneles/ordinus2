"use client";
import { IconCheck } from "@tabler/icons-react";
import Image from "next/image";
import { motion } from "motion/react";
import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

const features = [
  "Reduziu 80% do tempo em processos manuais",
  "Sistemas que escalam junto com o negócio", 
  "Integrações que funcionam de verdade",
];

const testimonials = [
  { image: "/images/kishore_gunnam.jpg", name: "CEO TechCorp" },
  { image: "/images/manu_arora.jpg", name: "Diretor Inovação" },
  { image: "/images/person3.png", name: "Fundador StartupXYZ" },
  { image: "/images/person4.png", name: "CTO FinanceApp" },
  { image: "/images/person5.png", name: "Gerente de TI" },
  { image: "/images/person6.png", name: "Proprietário E-commerce" },
];

export function Testimonials() {
  return (
    <section className="relative w-full py-32 overflow-hidden bg-gradient-to-b from-[#0b0c10] to-[#16181d]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Clientes que <span className="bg-gradient-to-r from-[#ffe24b] to-[#2faa58] bg-clip-text text-transparent">confiam</span> na Ordinus
            </h2>

            <p className="text-neutral-400 text-lg max-w-md">
              Empresas de todos os tamanhos escolhem a Ordinus para transformar seus processos e impulsionar resultados reais.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#ffe24b]/20 flex items-center justify-center">
                    <IconCheck className="w-3 h-3 text-[#ffe24b]" />
                  </div>
                  <span className="text-neutral-300">{feature}</span>
                </div>
              ))}
            </div>

            <Button className="btn-primary px-8 py-3 text-black font-semibold hover:scale-105 transition-transform">
              Conhecer Cases
            </Button>
          </div>

          {/* Right Side - Orbiting Avatars */}
          <div className="relative h-[600px] overflow-hidden">
            <OrbitingIcons
              centerIcon={
                <div className="p-6 overflow-hidden z-20 flex items-center justify-center rounded-[20px] border-[2px] border-[#ffe24b] bg-gradient-to-br from-[#16181d] via-[#252932] to-[#16181d] shadow-[0_0_40px_rgba(255,228,75,0.3)]">
                  <OrdinusIcon className="w-16 h-16" />
                </div>
              }
              orbits={[
                {
                  icons: testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className="relative w-[100px] h-[100px] overflow-hidden rounded-full border-2 border-[#ffe24b]/30 bg-[#16181d] shadow-[0_0_20px_rgba(255,228,75,0.2)] hover:border-[#ffe24b] transition-colors group"
                    >
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={100}
                        height={100}
                        className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform"
                      />
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#16181d] border border-[#232836] rounded-lg text-xs text-[#ffe24b] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        {testimonial.name}
                      </div>
                    </div>
                  )),
                  radius: 200,
                  speed: 30,
                },
              ]}
              className="w-full h-full ml-20"
            />
            <div className="absolute inset-0 z-10 w-full h-full bg-gradient-to-l from-[#0b0c10] via-[#0b0c10]/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

const OrdinusIcon = ({ className }: { className?: string }) => {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <motion.div
        className="w-full h-full bg-gradient-to-br from-[#ffe24b] via-[#2faa58] to-[#325b93] rounded-xl flex items-center justify-center"
        animate={{ 
          scale: [1, 1.05, 1],
          rotate: [0, 5, 0, -5, 0]
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <span className="text-black font-bold text-2xl">O</span>
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#ffe24b]/20 via-[#2faa58]/20 to-[#325b93]/20 rounded-xl"
        animate={{ 
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
    </div>
  );
};

const OrbitingIcons = ({
  centerIcon,
  orbits,
  className,
}: {
  centerIcon?: React.ReactNode;
  orbits: Array<{
    icons: React.ReactNode[];
    radius?: number;
    speed?: number;
    rotationDirection?: "clockwise" | "anticlockwise";
  }>;
  className?: string;
}) => {
  // Precalculate all orbit data
  const orbitData = React.useMemo(() => {
    return orbits.map((orbit, orbitIndex) => {
      const radius = orbit.radius || 100 + orbitIndex * 80;
      const speed = orbit.speed || 1;
      const iconCount = orbit.icons.length;

      // Calculate angles for each icon with even distribution
      const angleStep = 360 / iconCount;
      const angles = Array.from({ length: iconCount }, (_, i) => angleStep * i);

      // Precalculate positions and animations for each icon
      const iconData = angles.map((angle) => {
        const rotationAngle =
          orbit.rotationDirection === "clockwise"
            ? [angle, angle - 360]
            : [angle, angle + 360];

        return {
          angle,
          rotationAngle,
          position: {
            x: radius * Math.cos((angle * Math.PI) / 180),
            y: radius * Math.sin((angle * Math.PI) / 180),
          },
          animation: {
            initial: {
              rotate: angle,
              scale: 1,
              opacity: 1,
            },
            animate: {
              rotate: rotationAngle,
              scale: 1,
              opacity: 1,
            },
            transition: {
              rotate: {
                duration: speed,
                repeat: Infinity,
                ease: "linear",
              },
            },
            counterRotation: {
              initial: { rotate: -angle },
              animate: {
                rotate:
                  orbit.rotationDirection === "clockwise"
                    ? [-angle, -angle + 360]
                    : [-angle, -angle - 360],
              },
              transition: {
                duration: speed,
                repeat: Infinity,
                ease: "linear",
              },
            },
          },
        };
      });

      return {
        radius,
        speed,
        iconData,
        rotationDirection: orbit.rotationDirection,
      };
    });
  }, [orbits]);

  return (
    <div className={cn("relative", className)}>
      {centerIcon && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          {centerIcon}
        </div>
      )}
      {orbitData.map((orbit, orbitIndex) => (
        <div
          key={orbitIndex}
          className="absolute top-0 left-0 w-full h-full"
          style={{ zIndex: orbits.length - orbitIndex }}
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: orbit.radius * 2 + "px",
              height: orbit.radius * 2 + "px",
            }}
          />

          {orbit.iconData.map((icon, iconIndex) => (
            <motion.div
              key={iconIndex}
              className="absolute"
              style={{
                width: "40px",
                height: "40px",
                left: `calc(50% - 20px)`,
                top: `calc(50% - 20px)`,
                transformOrigin: "center center",
              }}
              initial={icon.animation.initial}
              animate={icon.animation.animate}
              transition={icon.animation.transition}
            >
              <div
                style={{
                  position: "absolute",
                  left: `${orbit.radius}px`,
                  transformOrigin: "center center",
                }}
              >
                <motion.div
                  initial={icon.animation.counterRotation.initial}
                  animate={icon.animation.counterRotation.animate}
                  transition={icon.animation.counterRotation.transition}
                >
                  {orbits[orbitIndex].icons[iconIndex]}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
};
