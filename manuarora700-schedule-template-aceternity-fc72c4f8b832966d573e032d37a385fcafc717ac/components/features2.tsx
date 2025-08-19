"use client";

import { cn } from "@/lib/utils";
import React, { useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import DottedMap from "dotted-map";
import {
  IconBrandDiscord,
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandReddit,
  IconBrandTwitch,
  IconBrandTwitter,
  IconBrandYoutube,
  IconCircleArrowLeft,
} from "@tabler/icons-react";
import { Logo, LogoIcon } from "./logo";

export function Features2() {
  return (
    <div
      id="solutions"
      className="w-full max-w-7xl mx-auto py-4 px-4 md:px-8 md:my-20 md:py-32"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Soluções que{" "}
          <span className="bg-gradient-to-r from-[#ffe24b] to-[#2faa58] bg-clip-text text-transparent">transformam</span>
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
          Desenvolvemos tecnologia sob medida para cada desafio do seu negócio, 
          com automação, IA e integração completa.
        </p>
      </div>
      <div className="mt-20 grid cols-1 lg:grid-cols-5 gap-4 auto-rows-[25rem] max-w-3xl mx-auto lg:max-w-none">
        <Card className="flex relative flex-col justify-between lg:col-span-3">
          <div className="absolute inset-0">
            <AutomationView />
          </div>
          <div className="absolute z-10 inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0b0c10] via-[#16181d]/90 to-transparent" />
          <CardContent className="absolute z-10 bottom-0">
            <CardTitle>Automação de processos</CardTitle>
            <CardDescription>
              Eliminamos tarefas repetitivas e padronizamos operações para sua equipe focar no crescimento da empresa.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="flex flex-col relative justify-between lg:col-span-2">
          <Chart />
          <div className="absolute z-10 inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#0b0c10] via-[#16181d]/90 to-transparent" />
          <CardContent className="absolute z-10 bottom-0">
            <CardTitle>Inteligência artificial aplicada</CardTitle>
            <CardDescription>
              IA personalizada para análise de dados, automação de decisões e geração de insights para seu negócio.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="flex flex-col relative justify-between lg:col-span-2 bg-transparent">
          <div className="absolute inset-0 flex items-center justify-center">
            <TechStackOrbit />
          </div>
          <div className="absolute z-10 inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0b0c10] via-[#16181d]/90 to-transparent" />
          <CardContent className="absolute z-10 bottom-0">
            <CardTitle>Integrações inteligentes</CardTitle>
            <CardDescription>
              Conectamos sistemas antigos e novos, WhatsApp, e-mail, ERPs, APIs e muito mais de forma segura.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between lg:col-span-3">
          <CardSkeletonBody>
            <div className="w-full h-full p-4 rounded-lg px-2 md:px-10 mt-6">
              <OrdinusSystemCard />
            </div>
          </CardSkeletonBody>
          <CardContent className="h-40">
            <CardTitle>Sistemas personalizados</CardTitle>
            <CardDescription>Construímos do zero, totalmente adaptados ao que sua operação precisa.</CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export const SkeletonTwo = () => {
  return (
    <div className="h-60 md:h-60  flex flex-col items-center relative bg-transparent mt-10"></div>
  );
};

// Card structure
const CardSkeletonBody = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("overflow-hidden relative w-full h-full", className)}>
      {children}
    </div>
  );
};

const CardContent = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn("p-6", className)}>{children}</div>;
};

const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3
      className={cn(
        "inline-block text-[22px] font-[600] leading-[31px] text-white",
        className
      )}
    >
      {children}
    </h3>
  );
};
const CardDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        "font-sans max-w-sm text-sm font-normal tracking-tight mt-2 text-neutral-400",
        className
      )}
    >
      {children}
    </p>
  );
};

const Card = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      whileHover="animate"
      className={cn(
        "group relative isolate flex flex-col rounded-2xl card-premium hover:scale-[1.02] transition-all duration-300 hover:shadow-[0_4px_24px_-4px_#ffe24b40] overflow-hidden",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

const AutomationView = () => {
  const automationSteps = [
    { name: "Input", x: "10%", y: "20%", status: "processing" },
    { name: "Process", x: "40%", y: "35%", status: "active" },
    { name: "AI Check", x: "70%", y: "20%", status: "complete" },
    { name: "Output", x: "85%", y: "50%", status: "ready" },
  ];

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0b0c10] to-[#16181d] p-4">
      {/* Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffe24b" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#2faa58" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#325b93" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path
          d="M 10% 20% Q 25% 10% 40% 35% Q 55% 60% 70% 20% Q 77% 35% 85% 50%"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5,5"
          className="animate-pulse"
        />
      </svg>

      {/* Automation Steps */}
      <div className="absolute inset-0" style={{ zIndex: 2 }}>
        {automationSteps.map((step, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{ left: step.x, top: step.y }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            <div className={`
              w-16 h-16 rounded-full border-2 flex items-center justify-center text-xs font-bold
              ${step.status === 'active' ? 'bg-[#ffe24b] border-[#ffe24b] text-black' : 
                step.status === 'complete' ? 'bg-[#2faa58] border-[#2faa58] text-white' :
                step.status === 'processing' ? 'bg-[#325b93] border-[#325b93] text-white' :
                'bg-[#232836] border-[#ffe24b] text-[#ffe24b]'}
              shadow-lg backdrop-blur-sm
            `}>
              {step.status === 'active' && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-3 h-3 border-2 border-black border-t-transparent rounded-full"
                />
              )}
              {step.status !== 'active' && (
                <span className="text-center leading-tight">{step.name}</span>
              )}
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-[#ffe24b] rounded-lg bg-[#16181d]/80 border border-[#232836]">
              {step.name}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20" style={{ zIndex: 0 }}>
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, #ffe24b20 1px, transparent 1px),
              linear-gradient(to bottom, #ffe24b20 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
        />
      </div>
    </div>
  );
};

const Chart = () => {
  return (
    <div className="bg-[#16181d] mx-auto m-4 rounded-[18px_18px_0px_0px] border border-[#232836] border-[0.4px] p-2 max-w-[290px] w-full shadow-[0_4px_24px_-4px_#ffe24b20]">
      {/* Window Controls */}
      <div className="flex gap-2 mb-8">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57] cursor-pointer hover:opacity-80"></div>
        <div className="w-3 h-3 rounded-full bg-[#FEBC2E] cursor-pointer hover:opacity-80"></div>
        <div className="w-3 h-3 rounded-full bg-[#28C840] cursor-pointer hover:opacity-80"></div>
      </div>

      {/* Chart Container */}
      <div className="relative mx-auto h-[200px] w-[260px]">
        {/* Chart Bars - AI Performance Data */}
        <div className="absolute bottom-16 top-0 left-0 right-0 flex items-end justify-between gap-4 h-[190px]">
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "30%" }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="w-full rounded-t-[15px] bg-gradient-to-t from-[#325b93] to-[#325b93]/60 hover:opacity-80 cursor-pointer transition-opacity"
          />
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "70%" }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-full rounded-t-[15px] bg-gradient-to-t from-[#2faa58] to-[#2faa58]/60 hover:opacity-80 cursor-pointer transition-opacity"
          />
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "40%" }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-full rounded-t-[15px] bg-gradient-to-t from-[#325b93] to-[#325b93]/60 hover:opacity-80 cursor-pointer transition-opacity"
          />
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "80%" }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-full rounded-t-[15px] bg-gradient-to-t from-[#2faa58] to-[#2faa58]/60 hover:opacity-80 cursor-pointer transition-opacity"
          />
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "50%" }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="w-full rounded-t-[15px] bg-gradient-to-t from-[#325b93] to-[#325b93]/60 hover:opacity-80 cursor-pointer transition-opacity"
          />
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-full rounded-t-[15px] bg-gradient-to-t from-[#ffe24b] to-[#ffe24b]/60 hover:opacity-90 cursor-pointer transition-opacity relative"
          />
        </div>

        {/* IA Labels */}
        <motion.div
          className="absolute top-10 -left-10"
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ x: 5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <div className="bg-[#2faa58] text-white px-4 py-1.5 rounded-lg text-sm cursor-none hover:opacity-90 transition-opacity border border-[#ffe24b]/40 flex items-center gap-2 shadow-[0px_0px_8px_0px_rgba(255,228,75,0.25)_inset] backdrop-blur-[6px]">
              IA Insights
              <AIIcon className="absolute -top-4 -right-4" />
            </div>
          </div>
        </motion.div>
        <motion.div
          className="absolute top-0 -right-20"
          initial={{ x: 20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ x: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <div className="bg-[#325b93] relative text-white px-4 py-1.5 rounded-lg text-sm cursor-none hover:opacity-90 transition-opacity border border-[#ffe24b]/40 flex items-center gap-2 shadow-[0px_0px_8px_0px_rgba(255,228,75,0.25)_inset] backdrop-blur-[6px]">
              <AIIcon className="scale-x-[-1] absolute -top-4 -left-4" />
              Analytics
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="absolute p-1 justify-between bg-[#16181d] border border-[#232836] -bottom-4 -left-10 -right-10 flex rounded-full items-center gap-4">
          <div></div>
          <button className="text-white text-right px-6 py-2 rounded-[37px] bg-gradient-to-r from-[#ffe24b] to-[#2faa58] text-black font-semibold hover:scale-105 transition-transform cursor-pointer">
            Relatório IA
          </button>
        </div>
      </div>
    </div>
  );
};

const AIIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2L13.09 8.26L22 12L13.09 15.74L12 22L10.91 15.74L2 12L10.91 8.26L12 2Z"
        fill="#ffe24b"
        stroke="#ffe24b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" fill="#0b0c10" />
    </svg>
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
    className?: string;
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
        className: orbit.className,
      };
    });
  }, [orbits]);

  return (
    <div className={cn("relative w-[200px] h-[200px]", className)}>
      {centerIcon && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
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
            className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full",
              orbit.className
            )}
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
                  className="w-8 h-8 rounded-full bg-gray-700 p-2 flex items-center justify-center border-[0.7px] border-[#E4E4E4] bg-gradient-to-b mix-blend-luminosity shadow-[inset_0px_0px_8px_0px_rgba(248,248,248,0.25)] drop-shadow-[0px_4px_6px_rgba(0,0,0,0.10)]  will-change-transform"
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

const TechStackOrbit = () => {
  // Ícones das tecnologias principais da Ordinus
  const techIcons1 = [
    <div key="react" className="w-6 h-6 bg-[#61DAFB] rounded-full flex items-center justify-center text-black font-bold text-xs">R</div>,
    <div key="node" className="w-6 h-6 bg-[#339933] rounded-full flex items-center justify-center text-white font-bold text-xs">N</div>,
    <div key="python" className="w-6 h-6 bg-[#3776AB] rounded-full flex items-center justify-center text-white font-bold text-xs">P</div>,
  ];

  const techIcons2 = [
    <div key="aws" className="w-6 h-6 bg-[#FF9900] rounded-full flex items-center justify-center text-white font-bold text-xs">A</div>,
    <div key="docker" className="w-6 h-6 bg-[#2496ED] rounded-full flex items-center justify-center text-white font-bold text-xs">D</div>,
    <div key="postgres" className="w-6 h-6 bg-[#336791] rounded-full flex items-center justify-center text-white font-bold text-xs">P</div>,
    <div key="ai" className="w-6 h-6 bg-[#ffe24b] rounded-full flex items-center justify-center text-black font-bold text-xs">AI</div>,
  ];

  return (
    <OrbitingIcons
      centerIcon={
        <div className="h-12 w-12 bg-gradient-to-r from-[#ffe24b] to-[#2faa58] rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-lg">O</span>
        </div>
      }
      orbits={[
        {
          icons: techIcons1,
          rotationDirection: "anticlockwise",
          radius: 50,
          speed: 12,
          className: "border border-[#ffe24b]/30",
        },
        {
          icons: techIcons2,
          rotationDirection: "clockwise",
          radius: 90,
          speed: 18,
          className: "border border-[#2faa58]/30",
        },
        {
          icons: [...techIcons1, ...techIcons2].slice(0, 3),
          rotationDirection: "anticlockwise",
          radius: 130,
          speed: 8,
          className: "border border-[#325b93]/30",
        },
      ]}
    />
  );
};

const OrdinusSystemCard = () => {
  return (
    <div className="w-full h-full p-4 bg-[#16181d] border border-[#232836] rounded-xl">
      {/* System Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex items-center gap-2 mb-6"
      >
        <div className="flex gap-2">
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="w-3 h-3 rounded-full bg-[#2faa58]"
          ></motion.div>
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="w-3 h-3 rounded-full bg-[#ffe24b]"
          ></motion.div>
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="w-3 h-3 rounded-full bg-[#325b93]"
          ></motion.div>
        </div>
        <span className="text-neutral-400 text-sm ml-2">Sistema Ordinus v2.0</span>
      </motion.div>

      {/* System Content */}
      <div className="flex flex-col md:flex-row h-full gap-4">
        {/* Left Panel - System Status */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
          className="flex-shrink-0 bg-gradient-to-br from-[#191b23] to-[#252932] p-6 rounded-xl shadow-sm hover:shadow-[0_4px_24px_-4px_#ffe24b20] transition-shadow border border-[#232836]"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 bg-[#2faa58] rounded-full shadow-[0_0_10px_#2faa58]"
              />
              <span className="text-[#2faa58] font-medium text-sm">Sistema Online</span>
            </div>
            <div className="space-y-2">
              <div className="text-xs text-neutral-400">Status dos Módulos:</div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-300">Automação</span>
                  <span className="text-[#2faa58]">✓ Ativo</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-300">IA Engine</span>
                  <span className="text-[#ffe24b]">⚡ Processando</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-300">Integrações</span>
                  <span className="text-[#2faa58]">✓ Conectado</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Panel - Custom Features */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
          className="flex-1 bg-gradient-to-br from-[#191b23] to-[#252932] relative p-6 rounded-xl shadow-sm hover:shadow-[0_4px_24px_-4px_#ffe24b20] transition-shadow border border-[#232836]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col h-full justify-center items-center text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="mb-4"
            >
              <div className="h-12 w-12 bg-gradient-to-r from-[#ffe24b] via-[#2faa58] to-[#325b93] rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-xl">O</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-2"
            >
              <div className="text-white font-semibold">Sistema Personalizado</div>
              <div className="text-neutral-400 text-sm max-w-xs">
                Desenvolvido exclusivamente para suas necessidades específicas
              </div>
              <div className="flex gap-2 justify-center mt-4">
                <div className="px-3 py-1 bg-[#ffe24b]/20 rounded-full text-[#ffe24b] text-xs">Sob Medida</div>
                <div className="px-3 py-1 bg-[#2faa58]/20 rounded-full text-[#2faa58] text-xs">Escalável</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
