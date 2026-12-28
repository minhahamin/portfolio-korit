import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Github, Mail, MapPin, X } from 'lucide-react';
import {
  CAREER_HISTORY,
  EDUCATION_HISTORY,
  INCIDENT_POST_MORTEMS,
  PORTFOLIO_PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { ContactFormData, PortfolioProject } from '../types';
import profileImg from '../assets/images/profile.jpg';
import { CountUp, Reveal, ScrollProgress } from './motion';

const EMAIL = 'hlkm1667haha@gmail.com';
const GITHUB = 'https://github.com/minhahamin';

/** "🏥 MediRail (설명)" -> "MediRail" */
const shortName = (title: string) => title.replace(/^[^\p{L}\p{N}]+/u, '').split(' (')[0];

const FEATURED_IDS = ['project-mes', 'project-safewith', 'project-medirail'];
const featured = FEATURED_IDS.map((id) => PORTFOLIO_PROJECTS.find((p) => p.id === id)).filter(
  (p): p is PortfolioProject => Boolean(p),
);
const others = PORTFOLIO_PROJECTS.filter((p) => !FEATURED_IDS.includes(p.id));
const personalCount = PORTFOLIO_PROJECTS.filter((p) => p.category === 'personal').length;
const teamCount = PORTFOLIO_PROJECTS.filter((p) => p.category === 'team').length;
const PAGE_SIZE = 6;
const pageCount = Math.ceil(others.length / PAGE_SIZE);

const METRICS = [
  { value: '5곳', label: 'MES 제조사 납품' },
  { value: '95%', label: '조회 응답 시간 단축', detail: '5.2s → 0.28s' },
  { value: '77%', label: '대시보드 로딩 단축', detail: '3.5s → 0.8s' },
  { value: `${personalCount + teamCount}개`, label: '개인·팀 프로젝트', detail: `개인 ${personalCount} · 팀 ${teamCount}` },
];

const NAV = [
  ['프로젝트', '#projects'],
  ['AI 활용', '#ai-workflow'],
  ['문제 해결', '#cases'],
  ['경력', '#career'],
  ['기술', '#skills'],
];

const AI_STEPS = [
  { title: '요구사항 정리', text: '만들 기능과 지켜야 할 규칙(권한, 동시성, 금액 계산)을 먼저 정리해 작업을 지시합니다.' },
  { title: 'Claude Code로 구현', text: '화면과 API 구현, 반복 작업을 맡겨 작은 단위로 만들고 바로 실행해 봅니다.' },
  { title: '결과 검증', text: '테스트, 평가 데이터, 실제 화면으로 확인하고 어긋난 부분은 다시 고칩니다.' },
];

const AI_CHECKS = [
  { project: '써봄', text: '100명이 10자리에 동시 신청해도 10명만 선정되는지 테스트' },
  { project: 'Mallo Shopping', text: '검색어 50개로 문장 해석 정확도를 채점 (가격 88%, 카테고리 90%)' },
  { project: 'MediRail', text: 'pytest 337개와 E2E 39개를 CI에서 통과' },
];

const Section: React.FC<{ id: string; title: string; lead?: string; tinted?: boolean; children: React.ReactNode }> = ({
  id,
  title,
  lead,
  tinted,
  children,
}) => (
  <section id={id} className={`scroll-mt-16 py-16 sm:py-24 ${tinted ? 'bg-zinc-50' : 'bg-white'}`}>
    <div className="max-w-5xl mx-auto px-5">
      <Reveal>
        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">{title}</h2>
        {lead && <p className="mt-2 text-base text-zinc-600">{lead}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

const Chips: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((item) => (
      <li key={item} className="rounded-full bg-zinc-100 px-3 py-1 text-[13px] text-zinc-700">
        {item}
      </li>
    ))}
  </ul>
);

const ProjectModal: React.FC<{ project: PortfolioProject; onClose: () => void }> = ({ project, onClose }) => {
  const [index, setIndex] = useState(0);
  const shots = project.screenshots ?? [];
  const shot = shots[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const move = (step: number) => setIndex((i) => (i + step + shots.length) % shots.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-label={shortName(project.title)} className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-zinc-900">{shortName(project.title)}</h3>
            <p className="mt-1 text-sm text-pink-700">{project.role}</p>
          </div>
          <button onClick={onClose} aria-label="닫기" className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {shot && (
          <figure className="mt-5">
            <div className="relative rounded-xl border border-zinc-200 bg-zinc-100">
              <img src={shot.url} alt={shot.title} className="mx-auto h-60 sm:h-96 w-full object-contain" />
              {shots.length > 1 && (
                <>
                  <button onClick={() => move(-1)} aria-label="이전 화면" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={() => move(1)} aria-label="다음 화면" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <figcaption className="mt-2 text-sm text-zinc-600">
              {index + 1}/{shots.length} · {shot.title}
            </figcaption>
          </figure>
        )}

        <p className="mt-6 text-base leading-relaxed text-zinc-700">{project.summary}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-zinc-700 marker:text-pink-400">
          {project.architectureHighlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-5 rounded-xl bg-pink-50 p-4 text-[15px] font-semibold text-pink-900">{project.keyOutcome}</p>
        <div className="mt-5">
          <Chips items={project.techStack} />
        </div>
        <ProjectLinks project={project} />
      </div>
    </div>
  );
};

const ProjectLinks: React.FC<{ project: PortfolioProject }> = ({ project }) => {
  // 저장소 주소가 프로필 주소뿐인 프로젝트에는 버튼을 두지 않는다
  const repo = project.githubUrl && project.githubUrl !== GITHUB ? project.githubUrl : undefined;
  if (!repo) return null;
  return (
    <div className="mt-5 flex gap-4 text-sm font-semibold">
      {repo && (
        <a href={repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-700 hover:underline">
          <Github className="w-4 h-4" /> 코드
        </a>
      )}
    </div>
  );
};

const OtherProjects: React.FC<{ onOpen: (p: PortfolioProject) => void }> = ({ onOpen }) => {
  const [page, setPage] = useState(0);
  const pageButton = 'h-10 min-w-10 rounded-lg border px-3 text-sm font-semibold disabled:opacity-40';

  return (
    <>
      <h3 id="more-projects" className="mt-14 scroll-mt-20 text-lg font-bold">
        그 밖의 프로젝트 <span className="text-zinc-500">{others.length}</span>
      </h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {others.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 0.1} className="grid">
          <button onClick={() => onOpen(project)} className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-left hover:border-pink-400">
            {project.screenshots?.[0] && (
              <img
                src={project.screenshots[0].url}
                alt=""
                loading="lazy"
                className={`h-40 w-full bg-zinc-100 object-cover ${project.screenshots[0].focus === 'center' ? 'object-center' : 'object-top'}`}
              />
            )}
            <span className="block p-5">
              <span className="text-xs font-semibold text-zinc-500">{project.category === 'team' ? '팀 프로젝트' : '개인 프로젝트'}</span>
              <span className="mt-1 block text-lg font-bold">{shortName(project.title)}</span>
              <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-zinc-600">{project.subtitle}</span>
            </span>
          </button>
          </Reveal>
        ))}
      </div>
      {pageCount > 1 && (
        <nav aria-label="프로젝트 페이지" className="mt-6 flex justify-center gap-2">
          <button onClick={() => setPage(page - 1)} disabled={page === 0} className={`${pageButton} border-zinc-300 bg-white`}>
            이전
          </button>
          {Array.from({ length: pageCount }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              aria-current={i === page ? 'page' : undefined}
              className={`${pageButton} ${i === page ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-300 bg-white'}`}
            >
              {i + 1}
            </button>
          ))}
          <button onClick={() => setPage(page + 1)} disabled={page === pageCount - 1} className={`${pageButton} border-zinc-300 bg-white`}>
            다음
          </button>
        </nav>
      )}
    </>
  );
};

const Contact: React.FC = () => {
  const empty: ContactFormData = { name: '', email: '', company: '', message: '', type: 'recruitment' };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setForm(empty);
      setStatus('sent');
    } catch {
      setError(`전송하지 못했습니다. ${EMAIL}로 직접 보내주세요.`);
      setStatus('idle');
    }
  };

  const field = 'w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 focus:border-pink-500 focus:outline-none';
  const set = (key: keyof ContactFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <Section id="contact" title="연락하기" lead="채용 제안과 면접 요청을 기다립니다." tinted>
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-3 text-base">
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 font-semibold text-zinc-900 hover:text-pink-700 break-all">
            <Mail className="w-5 h-5 shrink-0 text-pink-500" /> {EMAIL}
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-zinc-900 hover:text-pink-700">
            <Github className="w-5 h-5 shrink-0 text-pink-500" /> github.com/minhahamin
          </a>
          <p className="flex items-center gap-2 font-semibold text-zinc-900">
            <MapPin className="w-5 h-5 shrink-0 text-pink-500" /> 부산
          </p>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input required aria-label="성함" placeholder="성함" value={form.name} onChange={set('name')} className={field} />
            <input required type="email" aria-label="회신받을 이메일" placeholder="회신받을 이메일" value={form.email} onChange={set('email')} className={field} />
          </div>
          <input aria-label="회사명" placeholder="회사명 (선택)" value={form.company} onChange={set('company')} className={field} />
          <textarea required aria-label="내용" placeholder="포지션이나 궁금한 점을 적어주세요" rows={5} value={form.message} onChange={set('message')} className={field} />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {status === 'sent' && <p role="status" className="text-sm text-emerald-700">전달되었습니다. 확인 후 답장드리겠습니다.</p>}
          <button disabled={status === 'sending'} className="w-full rounded-lg bg-[#f472b6] py-3.5 text-base font-bold text-zinc-900 hover:bg-pink-300 disabled:opacity-60">
            {status === 'sending' ? '전송 중...' : '메시지 보내기'}
          </button>
        </form>
      </div>
    </Section>
  );
};

export const Portfolio: React.FC = () => {
  const [open, setOpen] = useState<PortfolioProject | null>(null);
  const close = React.useCallback(() => setOpen(null), []);

  return (
    <div className="min-h-screen bg-white text-zinc-900 break-keep">
      <ScrollProgress />
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="max-w-5xl mx-auto flex h-16 items-center justify-between px-5">
          <a href="#" className="text-lg font-bold">
            홍민하<span className="text-pink-500">.</span>
          </a>
          <nav className="flex items-center gap-6 text-[15px] text-zinc-600">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="hidden sm:inline hover:text-pink-700">
                {label}
              </a>
            ))}
            <a href="#contact" className="rounded-full bg-[#f472b6] px-4 py-2 text-sm font-bold text-zinc-900 hover:bg-pink-300">
              연락하기
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-l from-pink-200 via-pink-50 to-white">
          <div className="max-w-5xl mx-auto px-5 pt-14 pb-16 sm:pt-24">
          <Reveal className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-base font-semibold text-pink-700">풀스택 개발자 · AI 에이전트</p>
              <h1 className="mt-3 text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
                현장에 납품해 본 개발자,
                <br />
                <span className="bg-[linear-gradient(transparent_62%,#fbcfe8_62%)]">AI 에이전트</span>까지 만듭니다.
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-600">
                React · Node.js로 MES와 안전관리 시스템을 만들었고, LangGraph 기반 AI 서비스를 직접 설계해 구현했습니다. 느리고
                중복되는 문제는 원인부터 찾아 고칩니다.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-6 py-3 font-semibold text-white hover:bg-zinc-700">
                  프로젝트 보기 <ArrowRight className="w-4 h-4" />
                </a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-6 py-3 font-semibold hover:border-zinc-900">
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>
            </div>
            <img src={profileImg} alt="홍민하 프로필 사진" className="aspect-[3/4] w-32 sm:w-52 shrink-0 rounded-2xl object-cover object-top ring-4 ring-white shadow-lg" />
          </Reveal>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 md:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label} className="flex flex-col bg-white p-5">
                <dt className="order-2 mt-1 text-sm font-semibold text-zinc-700">{m.label}</dt>
                <dd className="order-1 text-3xl sm:text-4xl font-bold text-pink-600"><CountUp value={m.value} /></dd>
                {m.detail && <dd className="order-3 text-sm text-zinc-500">{m.detail}</dd>}
              </div>
            ))}
          </dl>
          </div>
        </section>

        <Section id="projects" title="대표 프로젝트" lead="실무 2건과 AI 에이전트 1건입니다." tinted>
          <div className="space-y-6">
            {featured.map((project) => (
              <Reveal key={project.id}>
              <article className="grid overflow-hidden rounded-2xl border border-zinc-200 bg-white md:grid-cols-2">
                {project.screenshots?.[0] && (
                  <button onClick={() => setOpen(project)} aria-label={`${shortName(project.title)} 화면 보기`} className="bg-zinc-100">
                    <img src={project.screenshots[0].url} alt={project.screenshots[0].title} className="h-48 md:h-full w-full object-cover object-left-top" />
                  </button>
                )}
                <div className="p-6 sm:p-8">
                  <p className="text-sm font-semibold text-pink-700">{project.category === 'work' ? '실무' : '개인 프로젝트'}</p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-bold">{shortName(project.title)}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">{project.subtitle}</p>
                  <p className="mt-4 rounded-lg bg-pink-50 p-3 text-[15px] font-semibold text-pink-900">{project.keyOutcome}</p>
                  <div className="mt-4">
                    <Chips items={project.techStack.slice(0, 5)} />
                  </div>
                  <button onClick={() => setOpen(project)} className="mt-5 inline-flex items-center gap-1 text-[15px] font-bold text-zinc-900 hover:text-pink-700">
                    자세히 보기 <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
              </Reveal>
            ))}
          </div>

          <OtherProjects onOpen={setOpen} />
        </Section>

        <Section id="ai-workflow" title="AI와 일하는 방식" lead="개인 프로젝트 대부분을 Claude Code로 개발했습니다. 빠르게 만들고, 맞는지는 직접 확인합니다.">
          <ol className="grid gap-4 md:grid-cols-3">
            {AI_STEPS.map((step, i) => (
              <li key={step.title} className="grid">
                <Reveal delay={i * 0.1} className="rounded-2xl border border-zinc-200 p-6">
                  <span className="text-sm font-bold text-pink-600">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-6 rounded-2xl bg-pink-50 p-6">
            <h3 className="text-base font-bold text-pink-900">이렇게 검증했습니다</h3>
            <dl className="mt-3 space-y-2 text-[15px] leading-relaxed">
              {AI_CHECKS.map((check) => (
                <div key={check.project} className="sm:flex sm:gap-4">
                  <dt className="shrink-0 font-bold sm:w-36">{check.project}</dt>
                  <dd className="text-zinc-700">{check.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Section>

        <Section id="cases" title="문제를 이렇게 해결했습니다" lead="실무에서 겪은 문제의 원인과 조치입니다.">
          <Reveal className="divide-y divide-zinc-200 border-y border-zinc-200">
            {INCIDENT_POST_MORTEMS.map((item) => (
              <details key={item.id} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span>
                    <span className="block text-lg font-bold">{item.title.split(': ')[1] ?? item.title}</span>
                    <span className="mt-1 block text-[15px] font-semibold text-pink-700">{item.metricsAfter}</span>
                  </span>
                  <ChevronRight className="w-5 h-5 shrink-0 text-zinc-400 transition-transform group-open:rotate-90" />
                </summary>
                <dl className="mt-4 grid gap-4 text-[15px] leading-relaxed md:grid-cols-3">
                  {[
                    ['문제', item.symptom],
                    ['원인', item.rootCause],
                    ['해결', item.solution],
                  ].map(([term, text]) => (
                    <div key={term} className="rounded-xl bg-zinc-50 p-4">
                      <dt className="font-bold">{term}</dt>
                      <dd className="mt-1 text-zinc-600">{text}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </Reveal>
        </Section>

        <Section id="career" title="경력과 교육" tinted>
          <ol className="space-y-8 border-l-2 border-pink-200 pl-6">
            {CAREER_HISTORY.map((job) => (
              <li key={job.id}>
              <Reveal>
                <p className="text-sm font-semibold text-pink-700">
                  {[job.role, job.period].filter(Boolean).join(' · ')}
                </p>
                <h3 className="mt-1 text-xl font-bold">{job.company}</h3>
                <p className="text-base text-zinc-700">{job.summary}</p>
                <ul className="mt-2 list-disc pl-5 text-[15px] leading-relaxed text-zinc-600">
                  {job.duties.map((duty) => (
                    <li key={duty}>{duty}</li>
                  ))}
                </ul>
              </Reveal>
              </li>
            ))}
            {EDUCATION_HISTORY.map((edu) => (
              <li key={edu.id}>
              <Reveal>
                <p className="text-sm font-semibold text-zinc-500">
                  교육 · {edu.period} · {edu.status}
                </p>
                <h3 className="mt-1 text-lg font-bold">{edu.course}</h3>
                <p className="text-[15px] text-zinc-600">{edu.institution}</p>
              </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="기술 스택">
          <div className="space-y-6">
            {SKILL_CATEGORIES.map((category) => (
              <Reveal key={category.category} className="grid gap-2 md:grid-cols-[20rem_1fr] md:items-center">
                <h3 className="text-base font-bold">{category.category}</h3>
                <Chips items={category.skills.map((s) => s.name)} />
              </Reveal>
            ))}
          </div>
        </Section>

        <Contact />
      </main>

      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500">© 2026 Hong Minha</footer>

      {open && <ProjectModal key={open.id} project={open} onClose={close} />}
    </div>
  );
};
