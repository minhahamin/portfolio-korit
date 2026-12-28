import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Send, CheckCircle2, AlertCircle, MapPin, ExternalLink } from 'lucide-react';

import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    message: '',
    type: 'recruitment'
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('성함, 회신받을 이메일, 작성 내용을 모두 입력해주세요.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.error || '메시지 전송 중 오류가 발생했습니다.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || '메시지 전송에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#111113] relative border-t border-[#f472b6]/10 overflow-hidden">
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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
            홍민하 개발자와의 소통
          </h2>
          <p className="text-base text-[#c6c6ce]">
            채용 제안, 백엔드 아키텍처 컨설팅, 기술 교류 등 어떤 문의든 환영합니다.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          
          {/* Left Column: Direct Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#1c1c21] border border-[#f472b6]/30 p-6 sm:p-8 shadow-xl glass-card">
              <h3 className="text-xl font-heading font-bold text-white mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#f472b6]" />
                  <span>직접 연락처 정보</span>
                </span>
              </h3>

              <div className="space-y-4 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-[#111113] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1c1c21] border border-[#f472b6]/20 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#f472b6]" />
                    </div>
                    <div>
                      <span className="text-xs text-[#ababb5] uppercase block">Primary Email</span>
                      <a href="mailto:hlkm1667haha@gmail.com" className="text-white hover:text-[#f472b6] font-semibold transition-colors">
                        hlkm1667haha@gmail.com
                      </a>
                    </div>
                  </div>
                  <a
                    href="mailto:hlkm1667haha@gmail.com?subject=[포트폴리오 문의] 홍민하 개발자님께&body=안녕하세요, "
                    className="p-1.5 rounded-lg bg-[#1c1c21] hover:bg-[#f472b6] text-[#c6c6ce] hover:text-[#111113] border border-white/10 transition-colors"
                    title="기본 메일 앱으로 직접 발송"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="p-3.5 rounded-xl bg-[#111113] border border-white/10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#1c1c21] border border-[#f472b6]/20 flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4 text-[#f472b6]" />
                  </div>
                  <div>
                    <span className="text-xs text-[#ababb5] uppercase block">GitHub Profile</span>
                    <a href="https://github.com/minhahamin" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#f472b6] font-semibold transition-colors">
                      github.com/minhahamin
                    </a>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#111113] border border-white/10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#1c1c21] border border-[#f472b6]/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#f472b6]" />
                  </div>
                  <div>
                    <span className="text-xs text-[#ababb5] uppercase block">Location</span>
                    <span className="text-white font-semibold">Busan, Korea</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 text-xs text-[#c6c6ce] space-y-2">
                <p className="leading-relaxed">
                  문의 주시면 평균 <strong>2시간 이내</strong>에 메일로 신속하게 답변 드리겠습니다.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#1c1c21] border border-[#f472b6]/30 p-6 sm:p-8 shadow-xl glass-card">
              
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">
                    메시지가 전달되었습니다
                  </h3>
                  <p className="text-sm text-[#c6c6ce] max-w-md mx-auto mb-6 leading-relaxed">
                    확인 후 입력하신 이메일로 답변드리겠습니다.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', company: '', message: '', type: 'recruitment' });
                      }}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#f472b6] text-[#111113] hover:shadow-[0_0_15px_rgba(244,114,182,0.4)] transition-all cursor-pointer"
                    >
                      새 메시지 보내기
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Category Type */}
                  <div>
                    <label className="block text-xs font-mono text-[#c6c6ce] uppercase mb-2">
                      문의 유형 선택
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'recruitment' })}
                        className={`py-2 px-3 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                          formData.type === 'recruitment'
                            ? 'bg-[#f472b6] text-[#111113]'
                            : 'bg-[#111113] text-[#c6c6ce] border border-white/10'
                        }`}
                      >
                        채용 제안
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'project' })}
                        className={`py-2 px-3 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                          formData.type === 'project'
                            ? 'bg-[#f472b6] text-[#111113]'
                            : 'bg-[#111113] text-[#c6c6ce] border border-white/10'
                        }`}
                      >
                        프로젝트 협업
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'coffee_chat' })}
                        className={`py-2 px-3 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                          formData.type === 'coffee_chat'
                            ? 'bg-[#f472b6] text-[#111113]'
                            : 'bg-[#111113] text-[#c6c6ce] border border-white/10'
                        }`}
                      >
                        커피챗 / 질의
                      </button>
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#c6c6ce] uppercase mb-1">
                        성함 / 담당자명 *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="예: 홍길동"
                        className="w-full bg-[#111113] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#f472b6] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#c6c6ce] uppercase mb-1">
                        회신받을 이메일 *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="example@company.com"
                        className="w-full bg-[#111113] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#f472b6] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-xs font-mono text-[#c6c6ce] uppercase mb-1">
                      소속 회사 / 팀명 (선택)
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="예: 테크 컴퍼니 백엔드 팀"
                      className="w-full bg-[#111113] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#f472b6] focus:outline-none"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono text-[#c6c6ce] uppercase mb-1">
                      문의 및 포지션 상세 내용 *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="프로젝트 개요, 채용 직무, 궁금하신 점을 작성해 주세요..."
                      rows={5}
                      className="w-full bg-[#111113] text-white text-xs p-3 rounded-xl border border-white/10 focus:border-[#f472b6] focus:outline-none resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f472b6] to-[#f472b6] text-[#111113] hover:shadow-[0_0_20px_rgba(244,114,182,0.4)] transition-all duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? '전송 중...' : '메시지 보내기'}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </motion.div>

      </div>

    </section>
  );
};
