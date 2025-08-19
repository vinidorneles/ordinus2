import React from "react";
import { Button } from "./button";

const ServiceCard = ({
  service,
  description,
  isHighlighted = false,
  features,
  ctaText = "Solicitar Orçamento"
}: {
  service: string;
  description: string;
  isHighlighted?: boolean;
  features: string[];
  ctaText?: string;
}) => {
  return (
    <div
      className={`relative rounded-[32px] flex flex-col gap-3 p-4 ${
        isHighlighted
          ? "border border-[#ffe24b] bg-gradient-to-b from-[#ffe24b] via-[#2faa58] to-[#325b93]"
          : "border border-[#232836]"
      }`}
    >
      <div className="space-y-8 p-6 bg-[#16181d] rounded-[24px] card-premium pb-8">
        <div className="flex flex-col">
          <h3 className="text-[18px] w-fit font-semibold text-white rounded-[16px] border border-[#ffe24b]/30 bg-gradient-to-r from-[#ffe24b]/10 to-[#2faa58]/10 flex justify-center items-center px-4 py-2">
            {service}
          </h3>
          <div className="mt-4">
            <p className="text-neutral-300 text-sm leading-relaxed">{description}</p>
          </div>
        </div>

        <Button className="w-full btn-primary py-4 px-6 text-black font-semibold text-md hover:scale-105 transition-transform">
          {ctaText}
        </Button>

        <ul className="space-y-4">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <svg
                className="w-5 h-5 text-[#ffe24b] mr-3 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                />
              </svg>
              <span className="text-[14px] text-neutral-300">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default function Pricing() {
  const automacaoFeatures = [
    "Análise completa dos processos atuais",
    "Desenvolvimento de automações personalizadas", 
    "Integração com sistemas existentes",
    "Treinamento da equipe",
    "Suporte técnico por 3 meses",
    "Documentação técnica completa"
  ];

  const sistemaFeatures = [
    "Sistema desenvolvido 100% sob medida",
    "Arquitetura escalável e moderna",
    "Interface responsiva e intuitiva", 
    "Banco de dados otimizado",
    "Testes automatizados",
    "Deploy em ambiente de produção",
    "Suporte 24h por 6 meses",
    "Atualizações e melhorias contínuas"
  ];

  const consultoriaFeatures = [
    "Consultoria estratégica em tecnologia",
    "Análise de viabilidade técnica",
    "Arquitetura de soluções",
    "Revisão de código e processos",
    "Mentoria técnica da equipe",
    "Relatórios e recomendações"
  ];

  return (
    <div id="pricing" className="py-32 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Nossos <span className="bg-gradient-to-r from-[#ffe24b] to-[#2faa58] bg-clip-text text-transparent">Serviços</span>
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
          Soluções personalizadas para cada necessidade. Desenvolvemos tecnologia que realmente resolve seus desafios específicos.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 items-start">
        <ServiceCard 
          service="Automação de Processos" 
          description="Eliminamos tarefas repetitivas e otimizamos sua operação com automações inteligentes."
          features={automacaoFeatures} 
        />
        <ServiceCard
          service="Sistemas Personalizados"
          description="Desenvolvemos sistemas completos do zero, totalmente adaptados às suas necessidades específicas."
          features={sistemaFeatures}
          isHighlighted
          ctaText="Começar Projeto"
        />
        <ServiceCard 
          service="Consultoria & IA" 
          description="Orientação estratégica e implementação de soluções com inteligência artificial."
          features={consultoriaFeatures} 
        />
      </div>
      
      <div className="text-center mt-16">
        <p className="text-neutral-400 mb-6">
          Todos os projetos incluem planejamento personalizado e acompanhamento dedicado
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-2 text-[#2faa58]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
            </svg>
            <span>Orçamento sem compromisso</span>
          </div>
          <div className="flex items-center gap-2 text-[#2faa58]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
            </svg>
            <span>Reunião de alinhamento incluída</span>
          </div>
          <div className="flex items-center gap-2 text-[#2faa58]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
            </svg>
            <span>Transparência total no desenvolvimento</span>
          </div>
        </div>
      </div>
    </div>
  );
}
