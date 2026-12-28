import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll } from 'motion/react';

/** 화면에 들어올 때 아래에서 떠오르며 나타난다 */
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className,
}) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

/** "95%" 같은 값의 숫자 부분을 0부터 세어 올린다 */
export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const [, digits, suffix] = value.match(/^(\d+)(.*)$/) ?? ['', '0', value];
  const target = Number(digits);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setCurrent(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {reduce ? target : current}
        {suffix}
      </span>
    </span>
  );
};

/** 페이지를 얼마나 내렸는지 보여주는 상단 막대 */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[45] h-1 origin-left bg-[#f472b6]" />;
};
