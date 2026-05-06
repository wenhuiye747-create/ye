/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

// --- Data ---
const MEMBERS = [
  {
    name: "曺薇娟（Miyeon）",
    realName: "曺薇娟",
    stageName: "Miyeon",
    birth: "1997.01.31",
    nationality: "韩国",
    role: "主唱、门面",
    persona: "清冷御姐与温柔甜妹切换自如，舞台上气场全开，私下性格随和暖心",
    highlights: "拥有穿透力强的清亮嗓音，高音稳定且极具感染力，作为门面担当兼具颜值与实力。"
  },
  {
    name: "Minnie",
    realName: "妮查・约塔拉里克",
    stageName: "Minnie",
    birth: "1997.10.23",
    nationality: "泰国",
    role: "主唱、键盘手",
    persona: "甜酷慵懒，自带松弛感，笑容治愈，舞台上嗓音极具辨识度",
    highlights: "独特的蜜嗓唱腔自带氛围感，擅长词曲创作，多次参与制作。"
  },
  {
    name: "田小娟（Soyeon）",
    realName: "田小娟",
    stageName: "Soyeon",
    birth: "1998.08.26",
    nationality: "韩国",
    role: "队长、主 Rapper、制作人",
    persona: "拽酷霸气，创作才华横溢，性格果断坚韧",
    highlights: "全能制作人，组合大部分热门歌曲主理人，气场强大。"
  },
  {
    name: "宋雨琦（Yuqi）",
    realName: "宋雨琦",
    stageName: "Yuqi",
    birth: "1999.09.23",
    nationality: "中国",
    role: "主舞、主唱、Rapper",
    persona: "元气活力，性格爽朗直率，舞台上爆发力强",
    highlights: "全能型艺人，烟嗓辨识度极高，综艺感强，圈粉无数。"
  },
  {
    name: "叶舒华（Shuhua）",
    realName: "叶舒华",
    stageName: "Shuhua",
    birth: "2000.01.06",
    nationality: "中国台湾",
    role: "副唱、门面",
    persona: "清冷寡言，自带疏离感，舞台上气质独特",
    highlights: "颜值高，气质独特，随着发展逐步展现出更多可能性。"
  }
];

const TIMELINE = [
  { date: "2018.05.02", title: "《I am》", type: "迷你专辑", concept: "自我认知与觉醒", song: "LATATA", achievement: "出道即凭借独特风格引发关注，斩获多个新人奖。" },
  { date: "2018.08.14", title: "《I made》", type: "迷你专辑", concept: "自我创造与表达", song: "HANN (Alone)", achievement: "音源成绩大幅提升，主打曲蝉联音乐节目一位。" },
  { date: "2019.02.26", title: "《I trust》", type: "迷你专辑", concept: "信任与自我", song: "Senorita", achievement: "风格转型成熟，销量突破纪录，海外关注度显著提升。" },
  { date: "2020.04.06", title: "《I burn》", type: "迷你专辑", concept: "燃烧与重生", song: "Oh my god", achievement: "主打曲上线即横扫榜单，拿下多个一位。" },
  { date: "2022.03.14", title: "《I NEVER DIE》", type: "迷你专辑", concept: "反叛与自我主宰", song: "TOMBOY", achievement: "现象级回归，多周一位，TOMBOY 风格引发全网热潮。" },
  { date: "2023.05.15", title: "《I feel》", type: "正规专辑", concept: "自信与多元美", song: "QUEENCARD", achievement: "首张百万销量专辑，全球热度极高。" },
  { date: "2024.01.29", title: "《2》", type: "迷你专辑", concept: "二元对立与融合", song: "Super Lady", achievement: "延续强势风格，舞台表现炸裂，巩固全球粉丝基础。" }
];

// --- Custom Cursor ---
const Cursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, div[role="button"], .interactive')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] text-2xl mix-blend-difference"
      style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        animate={{ rotate: isHovered ? 360 : 0, scale: isHovered ? 1.5 : 1 }}
        transition={{ rotate: { repeat: Infinity, duration: 1, ease: "linear" }, scale: { duration: 0.2 } }}
      >
        💿
      </motion.div>
    </motion.div>
  );
};

// --- Components ---
const SectionTitle = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="mb-16 relative"
  >
    <div className="flex items-center gap-4">
      <span className="text-3xl text-brand-pink spray-paint">✦</span>
      <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter gradient-text-pink">
        {title}
      </h2>
    </div>
    <p className="text-gray-500 text-xs tracking-[0.5em] mt-2 uppercase pl-12">{subtitle}</p>
    <div className="absolute -left-4 top-1/2 w-[1px] h-20 bg-brand-pink/30 -translate-y-1/2" />
  </motion.div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const backgroundAlpha = useTransform(scrollYProgress, [0, 0.5], [0, 0.1]);

  return (
    <div className="relative min-h-screen">
      <Cursor />

      {/* Persistent Decorative Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <motion.div 
          style={{ opacity: backgroundAlpha }}
          className="absolute inset-0 bg-brand-pink/10 blur-[120px]" 
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
      </div>

      {/* --- HERO SECTION --- */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-[10%]">
        <motion.div
          animate={{ scale: [1, 1.02, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute text-[30vw] font-display font-bold text-brand-pink/20 select-none pointer-events-none blur-3xl"
        >
          IDLE
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center z-10"
        >
          <div className="flex items-center justify-center gap-6 mb-2">
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="text-4xl opacity-40">⛓️</motion.span>
            <h1 className="text-7xl md:text-[10rem] font-display font-bold gradient-text-pink leading-none interactive">
              (G) I-DLE
            </h1>
            <motion.span animate={{ rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="text-4xl opacity-40">⛓️</motion.span>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-2xl tracking-[0.6em] text-white/50 uppercase font-bold"
          >
            QUEENCARD・自我主宰，永不定义
          </motion.p>
          <div className="mt-12 flex justify-center gap-8">
            <div className="w-20 h-[1px] bg-brand-pink animate-pulse" />
            <span className="text-brand-silver/30 text-xs tracking-widest text-glow-silver">UNBOUNDED JOURNEY</span>
            <div className="w-20 h-[1px] bg-brand-pink animate-pulse" />
          </div>
        </motion.div>

        <div className="absolute bottom-10 flex flex-col items-center gap-4">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-brand-pink to-brand-pink" />
          <span className="text-[10px] tracking-[0.5em] text-white/20 uppercase">Scroll to Break Chains</span>
        </div>
      </section>

      {/* --- INTRO SECTION --- */}
      <section className="py-40 px-[10%] max-w-7xl mx-auto relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, rotate: -5 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="hidden lg:block border-[1px] border-dashed border-brand-pink/20 p-12 relative"
          >
            <div className="absolute -top-4 -left-4 text-4xl text-brand-pink animate-spin-slow">⛓️</div>
            <div className="text-glow-silver text-8xl font-display opacity-10 leading-none">THE CORE</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-brand-pink text-4xl font-bold tracking-tighter mix-blend-overlay">I-DLE</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative space-y-10"
          >
            <SectionTitle title="Concept" subtitle="组合发展介绍 / Self-Expression" />
            
            <div className="text-lg md:text-xl leading-[2] text-gray-400 space-y-8 pl-12 relative">
               <p className="selection:bg-brand-pink/30">
                2018 年 5 月 2 日，(G) I-DLE 由 Cube Entertainment 推出，是一支以 <span className="text-brand-pink font-bold border-b-2 border-brand-pink/20 pb-1">“自我表达、反叛精神”</span> 为核心的韩系女子组合。团队名中 “(G)” 代表 “Girl”，“I-DLE” 意为 “空闲、无所事事”，暗含 “打破束缚、自由生长” 的理念。
              </p>
              <div className="h-[1px] w-1/3 bg-brand-silver/10" />
              <p className="selection:bg-brand-pink/30">
                凭借独特的暗黑中性风与成员参与创作的音乐实力，打破韩团固有标签。从初期的暗黑奇幻，到 <span className="text-brand-pink font-bold italic">《TOMBOY》</span> 的中性拽酷，再到 <span className="text-brand-pink font-bold italic">《QUEENCARD》</span> 的自信多元，始终以 <span className="text-brand-pink">“女性力量”</span> 为核心，书写五代女团标杆。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- MEMBERS SECTION --- */}
      <section className="py-40 px-[10%] relative">
        <SectionTitle title="Archives" subtitle="成员档案 / Identity & Soul" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MEMBERS.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="industrial-border p-10 group interactive overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <span className="text-8xl font-display font-bold leading-none">{i + 1}</span>
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-brand-pink text-xs font-bold tracking-widest uppercase mb-4 mb-2">
                  <span>⛓️</span>
                  <span className="spray-paint">{member.role}</span>
                </div>
                <h3 className="text-3xl font-display mb-8 group-hover:gradient-text-pink transition-all">
                  {member.name}
                </h3>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4 border-l-2 border-brand-pink/20 pl-4 py-2">
                    <div>
                      <span className="text-[10px] text-white/30 uppercase block">Born</span>
                      <span className="text-sm text-gray-300">{member.birth}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-white/30 uppercase block">From</span>
                      <span className="text-sm text-gray-300">{member.nationality}</span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-[10px] text-brand-pink uppercase tracking-widest block mb-1">Persona</span>
                    <p className="text-sm text-gray-400 italic leading-relaxed">“{member.persona}”</p>
                  </div>
                  
                  <div>
                    <span className="text-[10px] text-white/30 uppercase tracking-widest block mb-1">Impact</span>
                    <p className="text-xs text-gray-500 leading-[1.8]">{member.highlights}</p>
                  </div>
                </div>
              </div>

              {/* Decorative Line Animation */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full bg-brand-pink shadow-[0_0_10px_#E85D75]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- TIMELINE SECTION --- */}
      <section className="py-40 px-[10%] max-w-5xl mx-auto">
        <SectionTitle title="History" subtitle="回归历程 / Ethereal Journey" />
        
        <div className="relative pl-12">
          {/* Vertical Time Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-pink via-brand-silver/20 to-brand-pink/10" />
          
          <div className="space-y-24">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative group interactive"
              >
                {/* Node Point */}
                <motion.div 
                  whileInView={{ scale: [1, 1.5, 1] }}
                  className="absolute -left-[53px] top-6 w-3 h-3 bg-brand-pink rounded-full border-4 border-bg-base z-10 group-hover:shadow-[0_0_15px_#E85D75] transition-all"
                />
                
                <div className="p-8 hover:bg-surface/30 transition-all duration-300 rounded-lg relative overflow-hidden backdrop-blur-sm border border-transparent hover:border-white/5">
                  <div className="text-brand-pink font-display text-sm italic mb-1 flex items-center gap-2">
                    <span className="text-[10px]">✦</span> {item.date}
                  </div>
                  <h3 className="text-3xl font-display group-hover:text-brand-pink transition-colors mb-6">{item.title}</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] text-white/30 uppercase tracking-[0.2em] block mb-1">Lead Song</span>
                        <span className="text-brand-pink font-bold border-b border-brand-pink/20">{item.song}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-white/30 uppercase tracking-[0.2em] block mb-1">Concept</span>
                        <span className="text-gray-400 italic">“{item.concept}”</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[9px] text-white/30 uppercase tracking-[0.2em] block mb-1">Achievements</span>
                      <p className="text-gray-500 leading-relaxed text-xs">{item.achievement}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-40 px-[10%] text-center border-t border-white/5 relative overflow-hidden bg-bg-base">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-pink/30 to-transparent" />
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-8 text-brand-silver/20 text-4xl">
              <span>⛓️</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-[1em] text-white/30 pl-[1em]">NEVER DIE</h2>
              <span>⛓️</span>
            </div>
            <div className="flex gap-12 font-display text-xs tracking-[0.5em] text-brand-pink/40 spray-paint">
              <span>TOMBOY</span>
              <span>QUEENCARD</span>
              <span>SUPER LADY</span>
            </div>
          </div>
          
          <div className="pt-20 space-y-4">
            <div className="w-24 h-[1px] bg-brand-pink/30 mx-auto" />
            <p className="text-[10px] text-white/40 tracking-[0.6em] uppercase">
              (G)I-DLE UNBOUND • INDUSTRIAL TYPOGRAPHY CONCEPT
            </p>
            <p className="text-[8px] text-white/20 tracking-[0.3em] uppercase italic">
              ENGINEERED BY AI STUDIO • NO IMAGES • PURE EMOTION
            </p>
          </div>
        </motion.div>
      </footer>

      {/* Side Decorative Text */}
      <div className="fixed bottom-10 left-10 rotate-90 origin-left hidden xl:block pointer-events-none">
        <span className="text-[9px] text-white/10 uppercase tracking-[2em] font-bold">UNBOUND_STREET_AESTHETIC_v.2.0</span>
      </div>
    </div>
  );
}
