import React from 'react';
import { motion } from 'motion/react';
import { Shield, ArrowRight, Search, Layers } from 'lucide-react';
import { HERO_TAGLINE } from '../data/portfolioData';

export const HeroSection: React.FC = () => {

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-grid-pattern">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f472b6]/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-[#2a2a31]/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1c1c21] border border-[#f472b6]/30 text-[#f472b6] text-xs font-mono mb-6 shadow-[0_0_20px_rgba(244,114,182,0.2)]">
            <Shield className="w-3.5 h-3.5 animate-pulse text-[#f472b6]" />
            <span>LOG-TRACKER &amp; DIGITAL SENTINEL PORTFOLIO</span>
          </div>

          {/* Main Headline (User's Exact Tagline) */}
          <h1 className="max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight leading-tight mb-6">
            &quot;로그 속의 보이지 않는 <br />
            단서를 추적하여, <br />
            <span className="text-gradient-cyan">
              사용자의 눈에 보이는 일상을 <br />
              빈틈없이 수호하는
            </span> 개발자&quot;
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-left sm:text-center text-[#c6c6ce] leading-relaxed mb-8">
            {HERO_TAGLINE.bio}
          </p>

          {/* Action Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#f472b6] text-[#111113] hover:shadow-[0_0_25px_rgba(244,114,182,0.4)] transition-all duration-300 hover:scale-105"
            >
              <Layers className="w-4 h-4" />
              <span>프로젝트 보기</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#root-cause"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#1c1c21] hover:bg-[#2a2a31] text-white border border-[#f472b6]/30 hover:border-[#f472b6] transition-all duration-300 shadow-sm"
            >
              <Search className="w-4 h-4 text-[#f472b6]" />
              <span>근본 해결(Root-Cause) 사례 보기</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
