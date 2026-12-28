import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Target, ShieldCheck, Flame, Users, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { KEYWORDS } from '../data/portfolioData';
import { KeywordItem } from '../types';

export const KeywordsSection: React.FC = () => {
  const [selectedKeyword, setSelectedKeyword] = useState<KeywordItem | null>(KEYWORDS[0]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-6 h-6 text-[#f472b6]" />;
      case 'Target': return <Target className="w-6 h-6 text-[#f472b6]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#f472b6]" />;
      case 'Flame': return <Flame className="w-6 h-6 text-[#f472b6]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#f472b6]" />;
      default: return <Sparkles className="w-6 h-6 text-[#f472b6]" />;
    }
  };

  return (
    <section id="keywords" className="py-20 bg-[#111113] relative border-t border-b border-[#f472b6]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono text-[#f472b6] tracking-widest uppercase px-3 py-1 rounded-full bg-[#1c1c21] border border-[#f472b6]/30 mb-3 inline-block">
            Core Identity &amp; Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
            개발자로서의 5가지 핵심 키워드
          </h2>
          <p className="text-base text-[#c6c6ce]">
            시스템 로그부터 사용자의 일상까지, 어떠한 결함도 용납하지 않는 제 가치관과 분석적 역량을 표현합니다.
          </p>
        </motion.div>

        {/* 5 Keyword Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {KEYWORDS.map((item, idx) => {
            const isSelected = selectedKeyword?.id === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedKeyword(item)}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#1c1c21] border-2 border-[#f472b6] shadow-[0_0_25px_rgba(244,114,182,0.3)] scale-[1.03]'
                    : 'bg-[#1c1c21]/50 border border-white/10 hover:border-[#f472b6]/40 hover:bg-[#1c1c21]/80'
                }`}
              >

                {isSelected && (
                  <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-[#f472b6]/30 to-transparent pointer-events-none" />
                )}

                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#111113] border border-[#f472b6]/20 flex items-center justify-center mb-4">
                    {getIcon(item.iconName)}
                  </div>
                  <div className="text-xs font-mono text-[#f472b6] font-semibold mb-1">
                    {item.tag}
                  </div>
                  <h3 className="text-base font-heading font-bold text-white mb-2 leading-snug">
                    {item.englishTag}
                  </h3>
                  <p className="text-xs text-[#c6c6ce] line-clamp-3 leading-relaxed">
                    {item.title}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#ababb5]">
                  <span>클릭 시 상세 보기</span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-[#f472b6] translate-x-1' : ''}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Keyword Detailed Highlight Showcase */}
        {selectedKeyword && (
          <div className="rounded-2xl bg-[#1c1c21] border border-[#f472b6]/30 p-6 sm:p-8 shadow-xl glass-card relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#111113] border border-[#f472b6]/40 flex items-center justify-center shrink-0">
                  {getIcon(selectedKeyword.iconName)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-mono text-[#f472b6] font-bold">{selectedKeyword.tag}</span>
                    <span className="text-xs text-[#ababb5]">/ {selectedKeyword.englishTag}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-2">
                    {selectedKeyword.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#c6c6ce] leading-relaxed">
                    {selectedKeyword.description}
                  </p>
                </div>
              </div>

              <div className="bg-[#111113] p-4 rounded-xl border border-[#f472b6]/20 shrink-0 md:max-w-xs">
                <div className="text-xs font-mono text-[#ababb5] uppercase mb-1 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-[#f472b6]" />
                  실제 프로젝트 검증 성과
                </div>
                <div className="text-xs font-semibold text-[#f472b6] leading-normal font-mono">
                  {selectedKeyword.highlightText}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
