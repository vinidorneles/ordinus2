"use client";
import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, useAnimation, useInView } from "framer-motion";
import { CanvasRevealEffect } from "./ui/canvas-reveal-effect";
interface FeatureCard {
  percentage: string;
  description: string;
}

const features: FeatureCard[] = [
  {
    percentage: "100%",
    description: "Sistemas personalizados",
  },
  {
    percentage: "24h",
    description: "Suporte contínuo",
  },
  {
    percentage: "IA",
    description: "Inteligência artificial aplicada",
  },
  {
    percentage: "Mobile",
    description: "Apps nativos e responsivos",
  },
];

export function Features() {
  return (
    <div className="w-full py-20 relative">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-white">
          Tecnologia que <span className="bg-gradient-to-r from-[#ffe24b] to-[#2faa58] bg-clip-text text-transparent">faz a diferença</span>
        </h2>
        <p className="text-neutral-400 mx-4 text-lg">
          Desenvolvemos soluções sob medida com as mais modernas tecnologias para transformar sua visão em realidade.
        </p>
      </div>

      <div
        style={{ zIndex: 10 }}
        className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4"
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className={cn(
              "relative p-6 rounded-xl border border-[#232836] bg-[#181A20]/80 backdrop-blur-sm card-premium",
              "hover:shadow-[0_4px_24px_-4px_#ffe24b40] hover:scale-[1.03] transition-all duration-300",
              "before:absolute before:top-0 before:left-1/2 before:-translate-x-1/2 before:h-[2px] before:w-12",
              "before:bg-gradient-to-r before:from-[#ffe24b] before:to-[#2faa58]"
            )}
          >
            <BackgroundGrid className="absolute rounded-xl inset-0 z-0" />
            <div className="absolute z-0 inset-0 rounded-xl h-full bg-gradient-to-br from-[#191b23]/50 via-[#252932]/30 to-[#16181d]/50" />
            <div className="relative">
              <h3 className="text-4xl font-bold mb-2 text-[#ffe24b]">{feature.percentage}</h3>
              <p className="text-neutral-300">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute rounded-full max-w-3xl mx-auto bottom-0 w-full left-1/2 -translate-x-1/2">
        <CanvasRevealEffect
          colors={[[255, 228, 75], [47, 170, 88], [50, 91, 147]]}
          dotSize={3}
          animationSpeed={1}
        />
        <div className="absolute z-10 inset-0 h-full bg-gradient-to-t from-[#0b0c10]/90 via-[#16181d]/60 to-transparent" />
      </div>
    </div>
  );
}

const BackgroundGrid = ({ className }: { className?: string }) => {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        scale: 1,
        transition: { duration: 1 },
      });
    }
  }, [controls, inView]);

  return (
    <div
      ref={ref}
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{
        backgroundImage: `
          linear-gradient(to right, #e5e5e5 1px, transparent 1px),
          linear-gradient(to bottom, #e5e5e5 1px, transparent 1px)
        `,
        backgroundSize: "20px 20px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={controls}
        className="absolute w-full h-full"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0"
        />
      </motion.div>
    </div>
  );
};
