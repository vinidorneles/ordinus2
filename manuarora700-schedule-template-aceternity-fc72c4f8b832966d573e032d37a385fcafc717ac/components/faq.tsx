"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconPlus } from "@tabler/icons-react";

const faqs = [
  {
    question: "Como funciona o processo de desenvolvimento de um sistema personalizado?",
    answer: "Começamos com uma reunião de alinhamento para entender suas necessidades específicas. Em seguida, elaboramos a arquitetura e prototipagem, desenvolvemos o sistema com acompanhamento constante, realizamos testes rigorosos e entregamos com documentação completa e treinamento da equipe."
  },
  {
    question: "Qual o prazo médio para desenvolver uma automação?",
    answer: "O prazo varia conforme a complexidade, mas automações simples ficam prontas em 2-4 semanas, enquanto projetos mais robustos podem levar de 6-12 semanas. Sempre fornecemos um cronograma detalhado após a análise inicial."
  },
  {
    question: "Vocês oferecem suporte após a entrega do projeto?",
    answer: "Sim! Todos os projetos incluem período de suporte técnico (3-6 meses dependendo do escopo), além de atualizações e melhorias. Também oferecemos contratos de manutenção contínua para empresas que preferem suporte permanente."
  },
  {
    question: "É possível integrar com sistemas que já utilizamos?",
    answer: "Absolutamente! Especializamo-nos em integrações complexas. Conectamos com ERPs, CRMs, WhatsApp Business, APIs de terceiros, bancos de dados legados e praticamente qualquer sistema que possua interfaces de integração."
  },
  {
    question: "Como garantem a segurança e confidencialidade dos dados?",
    answer: "Seguimos as melhores práticas de segurança da indústria, incluindo criptografia de dados, acesso restrito, backups seguros e compliance com LGPD. Assinamos NDAs e mantemos total sigilo sobre informações confidenciais dos clientes."
  },
  {
    question: "Qual a diferença entre consultoria e desenvolvimento de sistema?",
    answer: "A consultoria foca na estratégia e planejamento tecnológico, análise de viabilidade e orientação técnica. Já o desenvolvimento é a criação efetiva do sistema ou automação. Muitas vezes combinamos ambos para garantir as melhores soluções."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-32 bg-gradient-to-b from-[#16181d] to-[#0b0c10]">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Perguntas <span className="bg-gradient-to-r from-[#ffe24b] to-[#2faa58] bg-clip-text text-transparent">Frequentes</span>
          </h2>
          <p className="text-neutral-400 max-w-3xl mx-auto text-lg">
            Esclarecemos as principais dúvidas sobre nossos serviços de desenvolvimento, automação e consultoria em tecnologia.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 rounded-[24px] bg-[#16181d] border border-[#232836] p-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-[18px] border border-[#232836] bg-gradient-to-b from-[#191b23] via-[#252932] to-[#191b23] shadow-[0_4px_24px_-4px_rgba(255,228,75,0.1)] overflow-hidden hover:border-[#ffe24b]/30 transition-colors card-premium"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center gap-2 text-left"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <IconPlus size={20} className="text-[#ffe24b]" />
                </motion.div>
                <span className="text-lg text-white font-medium">{faq.question}</span>
              </button>
              <AnimatePresence mode="sync">
                {openIndex === index && (
                  <motion.div
                    key={`content-${index}`}
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { 
                        height: "auto",
                        opacity: 1,
                        transition: { 
                          type: "spring",
                          stiffness: 400,
                          damping: 40,
                          mass: 1
                        }
                      },
                      collapsed: { 
                        height: 0,
                        opacity: 0,
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 40,
                          mass: 1
                        }
                      }
                    }}
                    className="px-6 overflow-hidden"
                  >
                    <div className="pb-5">
                      <p className="text-neutral-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}