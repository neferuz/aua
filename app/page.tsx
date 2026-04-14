"use client";

import Link from "next/link";
import { motion, useTransform, AnimatePresence, useInView, useMotionValue, animate } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const NAV_LINKS = [
  { name: "Работы", href: "#work" },
  { name: "Подход", href: "#approach" },
  { name: "Направления", href: "#" },
  { name: "Journal", href: "#" },
  { name: "Клиенты", href: "#" },
  { name: "Контакты", href: "/contact" },
  { name: "Контакты", href: "/contact" },
];



const FOOTER_LINKS = [
  { name: "Instagram", href: "#" },
  { name: "Behance", href: "#" },
  { name: "Twitter / X", href: "#" },
  { name: "LinkedIn", href: "#" },
];

const TEMPLATE_LINKS = [
  { name: "Home", href: "#" },
  { name: "About", href: "#" },
  { name: "Services", href: "#" },
  { name: "Contact", href: "#" },
];

const WORK_ITEMS = [
  {
    title: "Asaka Bank",
    category: "Corporate",
    image: "https://aua2.netlify.app/media/Corporate/Asaka%20Bank%202.png",
    video: "https://framerusercontent.com/assets/Rtemo11bm5VyidQGs6zRJhEPU.mp4",
    aspect: "aspect-[1/1]"
  },
  {
    title: "Porsche",
    category: "3D Visuals",
    image: "https://aua2.netlify.app/media/3D/porsche.png",
    video: "https://framerusercontent.com/assets/Y16cseCt78yy0yxxYvsB1d88.mp4",
    aspect: "aspect-[3/4]"
  },
  {
    title: "Milaf",
    category: "Commercial",
    image: "https://aua2.netlify.app/media/Corporate/milaf%20cola.jpg",
    video: "https://framerusercontent.com/assets/Y16cseCt78yy0yxxYvsB1d88.mp4",
    aspect: "aspect-[4/3]"
  },
  {
    title: "BRB",
    category: "Brand Identity",
    image: "https://aua2.netlify.app/media/Corporate/brb.png",
    video: "https://framerusercontent.com/assets/Y16cseCt78yy0yxxYvsB1d88.mp4",
    aspect: "aspect-[1/1]"
  }
];

const SERVICE_ITEMS = [
  {
    title: "Campaigns & Creative",
    desc: "Концепции, сценарии и креативные активности для коммуникации бренда.",
    href: "#",
    image: "https://framerusercontent.com/images/MyxWwGhf3HJ0lwBgIJADTP2QxZ0.jpg"
  },
  {
    title: "Branding / Brand Platform",
    desc: "Строим бренд-платформу: позиционирование, сообщение, тональность и архитектура.",
    href: "#",
    image: "https://framerusercontent.com/images/3K9UvR6dI8vLq9B8zO8z4z3z2.jpg"
  },
  {
    title: "Film / Video Production",
    desc: "Реклама, бренд‑фильмы, корпоративные истории, контент‑серии — под задачу и тон бренда.",
    href: "#",
    image: "https://framerusercontent.com/images/8B9zR6dI8vLq9B8zO8z4z3z2.jpg"
  },
  {
    title: "Photo Production",
    desc: "Создаем фотографии, которые продают и усиливают бренд: кампейны, продукт, lifestyle.",
    href: "#",
    image: "https://framerusercontent.com/images/4B9zR6dI8vLq9B8zO8z4z3z2.jpg"
  },
  {
    title: "Reels Production — Vertica",
    desc: "Создание вертикального контента для соцсетей.",
    href: "#",
    image: "https://framerusercontent.com/images/MyxWwGhf3HJ0lwBgIJADTP2QxZ0.jpg"
  },
  {
    title: "Visuals CGI / 3D / VFX",
    desc: "CGI‑ролики, 3D‑визуализации, моушн и VFX.",
    href: "#",
    image: "https://framerusercontent.com/images/3K9UvR6dI8vLq9B8zO8z4z3z2.jpg"
  }
];

const JOURNAL_ITEMS = [
  {
    id: "01",
    title: "Approach",
    subtitle: "Почему мы начинаем со смысла",
    preview: "Коротко и по делу: как мы думаем, как принимаем решения и как держим качество.",
    content: {
      intro: "Коротко: сильная картинка без смысла даёт “красиво”, но не даёт результата. Смысл — это то, что зритель должен понять, почувствовать и запомнить.",
      blocks: [
        {
          title: "Что такое “смысл” в рекламе на практике",
          text: "Это не философия. Это три точных ответа:\n1. Кто мы? (позиция бренда простыми словами)\n2. Почему нам верить? (доказательство: продукт, сервис, опыт, цифры)\n3. Что сделать после просмотра? (действие / выбор / отношение)"
        },
        {
          title: "С чего начинается хороший проект",
          text: "Мы фиксируем основу ещё до продакшна:\n● Одно сообщение (1 фраза)\n● Один герой (продукт, человек, бренд)\n● Один конфликт/инсайт\n● Один тон"
        },
        {
          title: "Наш подход",
          text: "Мы упаковываем смысл в понятную систему:\nбриф → креативная рамка → сценарий → визуализация → продакшн → упаковка → релиз."
        }
      ]
    }
  },
  {
    id: "02",
    title: "Craft",
    subtitle: "Что делает кадр “дорогим”",
    preview: "Свет, ритм, звук и дисциплина — без лишнего бюджета.",
    content: {
      intro: "Коротко: “дорого” — это не про бюджет. Это про точность: свет, ритм, звук, детали и дисциплина кадра.",
      blocks: [
        {
          title: "1) Свет важнее камеры",
          text: "Премиальность ощущается в мягком объёме, контроле бликов и отделении объекта от фона. Дешево выглядит там, где свет случайный."
        },
        {
          title: "2) Композиция и “воздух”",
          text: "Чистые линии, понятный центр внимания, пространство для типографики, отсутствие визуального шума."
        },
        {
          title: "3) Звук = половина восприятия",
          text: "Даже идеальная картинка “падает” без чистого диалога, шумов и финального микса."
        },
        {
          title: "4) Ритм монтажа",
          text: "“Дорого” — когда монтаж не спешит без причины, держит внимание и ведёт по смыслу."
        }
      ]
    }
  },
  {
    id: "03",
    title: "Process",
    subtitle: "Продюсерская дисциплина",
    preview: "Как мы держим сроки, команду и качество по дороге к релизу.",
    content: {
      intro: "Коротко: качество не держится на вдохновении. Оно держится на процессе: роли, сроки, контрольные точки и ответственность.",
      blocks: [
        {
          title: "Почему большинство проектов “сыпется”",
          text: "Обычно причина одна: нет единого владельца результата, решения принимаются хаотично, правки приходят поздно."
        },
        {
          title: "Как мы строим процесс",
          text: "Один продюсер ведёт проект от старта до релиза.\n1. Brief & рамка\n2. Concept\n3. Pre-production\n4. Production\n5. Post-production\n6. Release-ready"
        },
        {
          title: "Итог для клиента",
          text: "Меньше согласований, меньше “сюрпризов”, результат стабилен, проект выходит вовремя."
        }
      ]
    }
  }
];

const CLIENTS = [
  "PORSCHE", "TOYOTA", "BMW", "DEEPAL", "LI XIANG", "AVATR", "HAVAL",
  "REGENERAION", "YANDEX TAXI", "YANDEX MARKET", "YANDEX ULTIMA",
  "UZCLAAS", "UCELL", "ASAKABANK", "BRB", "DAHUA", "TASHKENT CITY MALL",
  "AIJE", "CENTRIS FIT LADIES", "TECHNOGYM", "BEFIT", "PEPSI", "MILAF",
  "YOUR SERVICE", "STADA", "SPACE GAMING", "STARK GAMING", "MOTORFEST",
  "RINO JEANS", "LAYS", "ACWA POWER", "KOTEX", "DAMAR", "BUCHET",
  "AIZA", "AROMA COFFE", "GOZAL", "SPACE FUSION", "PAINTTONE", "EXPRESSO", "IAC"
];

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) => `${latest}${suffix}`);

  useEffect(() => {
    if (isInView) {
      animate(count, value, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
      });
    }
  }, [isInView, count, value]);

  return <motion.span ref={ref}>{displayText}</motion.span>;
}

function WorkItem({ item, index }: { item: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isHovered && videoRef.current) {
      videoRef.current.play().catch(() => { });
    } else if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [isHovered]);

  return (
    <Link href={`/project/${item.title.toLowerCase().replace(/\s+/g, '-')}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: index * 0.1 }}
        className="group relative cursor-crosshair pb-12 md:pb-20"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className={`relative overflow-hidden ${item.aspect} bg-white/5`}>
          <motion.img
            src={item.image}
            alt={item.title}
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:opacity-40"
          />

          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-10"
              >
                <video
                  ref={videoRef}
                  src={item.video}
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scanline Effect */}
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.08),rgba(255,0,0,0.02),rgba(255,0,0,0.08))] bg-[size:100%_4px,3px_100%] animate-noise" />
        </div>

        <div className="mt-6 md:mt-8 flex flex-col gap-3 md:gap-4">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-accent font-mono text-[9px] md:text-[10px] uppercase tracking-widest mb-1">[ 0{index + 1} ]</span>
              <motion.h3
                animate={{ x: isHovered ? 8 : 0 }}
                className="text-2xl md:text-3xl font-display font-medium uppercase tracking-tighter text-white"
              >
                {item.title}
              </motion.h3>
            </div>
          </div>
          <p className="text-[10px] md:text-[11px] text-white/30 uppercase tracking-[0.2em] font-medium pl-10">
            {item.category} — Architecture of Digital
          </p>
        </div>
      </motion.div>
    </Link>
  );
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-10 transition-all duration-300
                  ${isScrolled || isMobileMenuOpen
            ? "py-4 bg-[rgba(5,5,5,0.95)] backdrop-blur-md border-b border-white/5"
            : "py-6 md:py-8 bg-transparent border-b border-white/0"
          }`}
      >
        <div className="max-w-[1920px] mx-auto flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex-1 z-50">
            <Link href="/" className="text-xl font-bold tracking-tighter mix-blend-difference hover:text-accent transition-colors text-white font-display">
              AUA.
            </Link>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <div className="hidden xl:flex items-center gap-6 xl:gap-8 flex-1 justify-center">
            {[
              { name: "Работы", href: "#work" },
              { name: "Подход", href: "#approach" },
              { name: "Направления", href: "#services" },
              { name: "Journal", href: "#journal" },
              { name: "Клиенты", href: "#clients" },
              { name: "Контакты", href: "#footer" },
            ].map((link) => (
              <button
                key={link.name}
                onClick={(e) => scrollToSection(e, link.href)}
                className="group relative text-[10px] uppercase tracking-[0.2em] font-medium text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <span className="absolute -left-2 opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent">[</span>
                {link.name}
                <span className="absolute -right-2 opacity-0 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent">]</span>
              </button>
            ))}
          </div>

          {/* Right: Language & Button (Desktop) */}
          <div className="hidden xl:flex items-center gap-8 flex-1 justify-end">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-mono text-white/40">
              <button className="text-white hover:text-accent transition-colors">RU</button>
              <span className="text-white/20">|</span>
              <button className="hover:text-white transition-colors">EN</button>
            </div>

            <button
              onClick={(e) => scrollToSection(e, "#brief")}
              className="group relative px-6 py-2 bg-white border border-white hover:bg-transparent transition-colors duration-300 cursor-pointer"
            >
              <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.2em] text-black group-hover:text-white transition-colors">
                Запросить бриф
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="xl:hidden flex-1 flex justify-end z-50">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex flex-col justify-center gap-1.5 items-end cursor-pointer group"
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 6 : 0 }}
                className="w-8 h-[1px] bg-white group-hover:bg-accent transition-colors"
              />
              <motion.div
                animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                className="w-5 h-[1px] bg-white group-hover:bg-accent transition-colors"
              />
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -6 : 0, width: isMobileMenuOpen ? 32 : 12 }}
                className="h-[1px] bg-white group-hover:bg-accent transition-colors"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#050505] pt-32 px-6 flex flex-col"
          >
            {/* Background Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
            </div>

            <div className="flex flex-col gap-8 relative z-10">
              {[
                { name: "Работы", href: "#work" },
                { name: "Подход", href: "#approach" },
                { name: "Направления", href: "#services" },
                { name: "Journal", href: "#journal" },
                { name: "Клиенты", href: "#clients" },
                { name: "Контакты", href: "#footer" },
              ].map((link, idx) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-left py-2 border-b border-white/5 group"
                >
                  <span className="text-[10px] font-mono text-white/30 mr-4 group-hover:text-accent transition-colors">0{idx + 1}</span>
                  <span className="text-3xl font-display uppercase text-white group-hover:pl-4 transition-all duration-300">{link.name}</span>
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={(e) => scrollToSection(e, "#brief")}
                className="mt-8 w-full py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs hover:bg-accent hover:text-white transition-colors"
              >
                Запросить бриф
              </motion.button>

              <div className="mt-8 flex justify-between text-white/30 font-mono text-[10px] uppercase tracking-widest">
                <button>RU</button>
                <button>EN</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Home() {
  const containerRef = useRef(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [expandedJournal, setExpandedJournal] = useState<string | null>(null);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-white selection:bg-accent selection:text-white antialiased overflow-x-hidden">

      {/* Animated Noise Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div
          className="absolute inset-0 bg-repeat bg-[url('https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png')] bg-[size:150px] animate-noise"
        />
      </div>

      {/* Technical Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-100">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_90%)]" />
      </div>

      <Navbar />

      {/* Hero Section - Reverted to Technical Style */}
      <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end pb-20 px-6 md:px-10">
        <div className="absolute inset-0 z-0 select-none">
          <video
            src="/aua.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
        </div>

        {/* Technical Metadata */}
        <div className="absolute top-24 md:top-32 left-6 md:left-10 flex flex-col gap-1 text-[10px] font-mono text-white/50 uppercase tracking-widest z-10">
          <span>[ LAT: 41.3851° N ]</span>
          <span>[ LON: 2.1734° E ]</span>
        </div>

        <div className="relative z-10 w-full max-w-[1920px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="flex flex-col"
          >
            <span className="text-accent font-mono text-xs mb-4 uppercase tracking-[0.2em]">[ creative_collective ]</span>
            <h1 className="font-display font-medium text-white text-[13vw] md:text-[10vw] leading-[0.8] tracking-[-0.04em] uppercase">
              Creative <br />
              <span className="text-white/40">Video</span> Production
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="relative z-10 px-6 md:px-10 py-24 border-t border-white/5">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {WORK_ITEMS.map((item, index) => (
            <WorkItem key={item.title} item={item} index={index} />
          ))}
        </div>

        {/* Full Portfolio Button */}
        {/* Full Portfolio Button */}
        <div className="mt-20 flex flex-col items-center">
          <Link
            href="/portfolio"
            className="group relative px-6 md:px-8 py-3 md:py-4 border border-white/20 hover:border-accent transition-colors duration-300"
          >
            <span className="relative z-10 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-white group-hover:text-accent transition-colors">
              [ Все проекты ]
            </span>
            <div className="absolute inset-0 bg-white/5 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />
          </Link>

          <div className="mt-8 text-[9px] font-mono text-white/20 uppercase tracking-widest animate-pulse">
             /// Archive_Access_Granted
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 px-6 md:px-10 py-24 border-t border-white/5 bg-[#050505] overflow-hidden">
        {/* Technical Background Details */}
        <div className="absolute top-0 right-0 w-1/2 h-full border-l border-white/[0.02] pointer-events-none" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-white/[0.02] pointer-events-none" />

        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 md:gap-y-12 relative z-10">
            {[
              { num: 120, suffix: "+", label: "проектов", sub: "полный цикл, под ключ" },
              { num: 90, suffix: "%", label: "возврат клиентов", sub: "качество процесса" },
              { num: 5, suffix: " лет", label: "на рынке", sub: "опыт команды" },
              { num: 15, suffix: "", label: "наград", sub: "международные премии" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="flex flex-col items-center text-center relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                viewport={{ margin: "-100px" }}
              >
                {/* Mobile Grid Separators */}
                <div className="md:hidden absolute -right-[1px] top-0 h-full w-px bg-white/5 last:bg-transparent [&:nth-child(2n)]:hidden" />

                <div className="text-4xl md:text-6xl font-display font-medium text-white mb-2 md:mb-4 group-hover:text-accent transition-colors duration-500">
                  <Counter value={stat.num} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-accent font-bold mb-2 md:mb-4">{stat.label}</div>
                <div className="text-[8px] md:text-[9px] uppercase tracking-widest text-white/30 font-mono italic max-w-[100px] leading-tight mx-auto">// {stat.sub}</div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Status Bar for Stats */}
          <div className="mt-16 md:mt-20 pt-8 md:pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full md:bg-transparent md:p-0">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-[9px] font-mono text-white/60 md:text-white/40 uppercase tracking-widest">System Status: Active</span>
              </div>
              <div className="hidden md:block h-4 w-px bg-white/10" />
              <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest hidden md:block">Integrity: 100%</span>
            </div>
            <div className="text-[8px] md:text-[9px] font-mono text-white/20 uppercase tracking-[0.2em] text-center md:text-right">
              Creative Engineering & Strategic Digital Culture ©
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section (Original) */}
      <section id="approach" className="relative z-10 px-6 md:px-10 py-16 md:py-24 bg-[#050505] border-t border-white/5">
        <div className="max-w-[1700px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-12 border-b border-white/5 pb-12 items-end">
            <div className="lg:col-span-5">
              <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 md:mb-6 block">[ SYSTEM_CORE_V2 ]</span>
              <h2 className="text-4xl md:text-6xl font-display font-medium uppercase tracking-tighter text-white">Подход</h2>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-2xl text-sm md:text-xl font-light text-white/60 leading-relaxed">
                Мы начинаем не с «красиво», а с того, что бренд должен сказать и как это будет считываться. Дальше — режиссура, продюсирование и контроль качества до финального кадра.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {[
              {
                tag: "01",
                title: "Смысл и тон",
                desc: "Формулируем сообщение и тональность. Бренд говорит точно и ясно."
              },
              {
                tag: "02",
                title: "Система производства",
                desc: "Прозрачнейший процесс. Один продюсер, четкие этапы, контроль качества."
              },
              {
                tag: "03",
                title: "Релиз и жизнь",
                desc: "Адаптируем, упаковываем и запускаем. Ваш продукт готов к реальности."
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative group p-6 md:p-8 border border-white/5 hover:border-accent/30 transition-colors duration-500 bg-white/[0.02]"
              >
                <div className="absolute top-4 right-4 text-[10px] font-mono text-white/20 group-hover:text-accent transition-colors">
                  00{idx + 1}
                </div>
                <div className="h-0.5 md:h-1 w-8 md:w-12 bg-accent mb-6 md:mb-8" />
                <h3 className="text-base md:text-lg uppercase tracking-wide font-bold text-white mb-3 md:mb-4">
                  {item.title}
                </h3>
                <p className="text-xs text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services/Directions Section */}
      <section id="services" className="relative z-10 px-6 md:px-10 py-16 md:py-24 bg-[#050505] border-t border-white/5 overflow-hidden">
        <div className="max-w-[1920px] mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 border-b border-white/5 pb-8 md:pb-10">
            <div>
              <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 md:mb-6 block">[ OUR_DIRECTIONS ]</span>
              <h2 className="text-4xl md:text-6xl font-display font-medium uppercase tracking-tighter text-white">Направления</h2>
            </div>
            <div className="max-w-xl text-left md:text-right mt-6 md:mt-0">
              <p className="text-sm md:text-sm font-light text-white/40 leading-relaxed">
                Креатив и производство в одной системе — чтобы стиль был цельным, а процесс предсказуемым.
              </p>
            </div>
          </div>

          <div className="flex flex-col">
            {SERVICE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="group relative border-b border-white/5"
                onMouseEnter={() => setHoveredService(item.image)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center justify-between py-6 md:py-12 hover:px-8 transition-all duration-500 w-full hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-4 md:gap-12 flex-1">
                    <span className="text-xs md:text-sm font-mono text-white/20 group-hover:text-accent transition-colors">0{idx + 1}</span>
                    <h3 className="text-xl md:text-5xl uppercase tracking-tight font-display font-medium text-white group-hover:translate-x-4 transition-transform duration-500">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 md:gap-12 shrink-0">
                    <p className="hidden md:block text-xs text-white/40 max-w-xs text-right leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                      {item.desc}
                    </p>
                    <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-colors">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="md:w-3 md:h-3">
                        <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Image Reveal - Fixed Center */}
        <AnimatePresence>
          {hoveredService && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none hidden md:block w-[500px] h-[600px]"
            >
              <div className="w-full h-full relative overflow-hidden bg-[#050505] border border-white/10 shadow-2xl">
                <div className="absolute inset-0 bg-accent/10 z-10 mix-blend-overlay" />
                <img
                  src={hoveredService}
                  alt="Service preview"
                  className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700"
                />

                {/* Technical Overlays on Image */}
                <div className="absolute top-4 left-4 text-[9px] font-mono text-white/50">[ PREVIEW_MODE ]</div>
                <div className="absolute bottom-4 right-4 text-[9px] font-mono text-white/50">/// RENDER_07</div>
                <div className="absolute inset-0 border border-white/5 m-2" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Journal / Detailed Approach Section */}
      <section id="journal" className="relative z-10 px-6 md:px-10 py-16 md:py-24 bg-[#050505] border-t border-white/5">
        <div className="max-w-[1920px] mx-auto">
          <div className="mb-12 md:mb-20 border-b border-white/5 pb-8 md:pb-10">
            <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 md:mb-6 block">[ SYSTEM_CORE_V3 ]</span>
            <h2 className="text-4xl md:text-6xl font-display font-medium uppercase tracking-tighter text-white">Journal</h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {JOURNAL_ITEMS.map((item) => {
              const isOpen = expandedJournal === item.id;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => setExpandedJournal(isOpen ? null : item.id)}
                  className={`group relative border border-white/5 bg-white/[0.02] overflow-hidden cursor-pointer transition-colors duration-500 hover:border-accent/30 ${isOpen ? 'border-accent/30 bg-white/[0.04]' : ''}`}
                >
                  {/* Header */}
                  <div className="p-6 md:p-12 flex flex-col md:flex-row gap-6 md:gap-8 justify-between items-start md:items-center relative">
                    <div className="absolute top-6 right-6 md:hidden">
                      <span className="text-[10px] font-mono text-white/20">0{item.id}</span>
                    </div>

                    <div className="flex flex-col gap-2 md:gap-4 max-w-2xl w-full">
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-4">
                          <span className="hidden md:block text-accent font-mono text-xs">0{item.id}</span>
                          <h3 className="text-2xl md:text-4xl font-display uppercase tracking-tight text-white pr-12 md:pr-0">{item.title}</h3>
                        </div>
                        {/* Mobile Plus Button */}
                        <div className={`md:hidden absolute top-6 right-6 mt-8 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-accent border-accent text-white rotate-45' : 'group-hover:border-accent group-hover:text-accent'}`}>
                          +
                        </div>
                      </div>
                      <p className="text-base md:text-lg text-white/80 font-light pr-0 md:pr-0 mt-2 md:mt-0">{item.subtitle}</p>
                      <p className="text-sm text-white/40 block md:hidden mt-2 leading-relaxed">{item.preview}</p>
                    </div>

                    <div className="hidden md:flex items-center gap-12 shrink-0">
                      <p className="text-sm text-white/40 max-w-xs text-right hidden md:block">{item.preview}</p>
                      <div className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-accent border-accent text-white rotate-45' : 'group-hover:border-accent group-hover:text-accent'}`}>
                        +
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 md:px-12 pb-8 md:pb-12 pt-0 max-w-4xl">
                          <div className="w-full h-px bg-white/5 mb-6 md:mb-8" />
                          <p className="text-lg md:text-xl text-white/90 font-light mb-8 md:mb-12 leading-relaxed">
                            {item.content.intro}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 md:gap-y-12">
                            {item.content.blocks.map((block, bIdx) => (
                              <div key={bIdx} className="flex flex-col gap-2 md:gap-4">
                                <h4 className="text-xs md:text-sm font-bold uppercase tracking-widest text-accent">{block.title}</h4>
                                <p className="text-sm text-white/50 leading-relaxed whitespace-pre-line">{block.text}</p>
                              </div>
                            ))}
                          </div>

                          <div className="mt-8 md:mt-12 pt-8 md:pt-12 border-t border-white/5">
                            <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">/// END_OF_SECTION_{item.id}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="relative z-10 py-16 md:py-24 bg-[#050505] border-t border-white/5 overflow-hidden">
        <div className="max-w-[1920px] mx-auto px-6 md:px-10 mb-12">
          <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 md:mb-6 block">[ TRUSTED_BY ]</span>
          <h2 className="text-4xl md:text-6xl font-display font-medium uppercase tracking-tighter text-white mb-6">Клиенты</h2>
          <p className="max-w-2xl text-lg md:text-xl font-light text-white/60 leading-relaxed">
            Партнёры, которые ценят тон коммуникации, дисциплину и стабильный результат.
          </p>
        </div>

        {/* Marquee Container */}
        <div className="flex flex-col gap-4 relative">
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] pointer-events-none" />

          {/* Row 1 */}
          <div className="flex overflow-hidden group">
            <motion.div
              className="flex gap-8 whitespace-nowrap"
              animate={{ x: "-50%" }}
              transition={{ duration: 60, ease: "linear", repeat: Infinity }}
            >
              {[...CLIENTS, ...CLIENTS].map((client, idx) => (
                <div key={`${client}-${idx}`} className="flex items-center gap-8">
                  <span className="text-4xl md:text-5xl font-display font-bold uppercase text-white/20 group-hover:text-white/80 transition-colors duration-500">
                    {client}
                  </span>
                  <span className="text-accent/40 text-2xl">///</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 (Reverse) */}
          <div className="flex overflow-hidden group">
            <motion.div
              className="flex gap-8 whitespace-nowrap"
              animate={{ x: "0%" }}
              initial={{ x: "-50%" }}
              transition={{ duration: 60, ease: "linear", repeat: Infinity }}
            >
              {[...CLIENTS].reverse().concat([...CLIENTS].reverse()).map((client, idx) => (
                <div key={`${client}-${idx}-rev`} className="flex items-center gap-8">
                  <span className="text-4xl md:text-5xl font-display font-bold uppercase text-white/20 group-hover:text-white/80 transition-colors duration-500">
                    {client}
                  </span>
                  <span className="text-accent/40 text-2xl">///</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brief Request Section */}
      <section id="brief" className="relative z-10 px-6 md:px-10 py-16 md:py-24 bg-[#050505] border-t border-white/5">
        <div className="max-w-[1700px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

          {/* Left Column: Text */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 md:mb-6 block">[ START_PROJECT ]</span>
              <h2 className="text-4xl md:text-7xl font-display font-medium uppercase tracking-tighter text-white mb-6 md:mb-8">
                Запросить <br className="hidden md:block" /> бриф
              </h2>
              <p className="text-lg md:text-xl font-light text-white/60 leading-relaxed max-w-md">
                Расскажите о задаче, сроках и масштабе. Мы ответим, если проект подходит по формату и загрузке.
              </p>

              <div className="mt-10 md:mt-12 flex flex-col gap-2">
                <span className="text-[10px] md:text-xs uppercase tracking-widest text-white/30 font-mono">Contact directly:</span>
                <a href="mailto:hello@aua.agency" className="text-xl md:text-2xl text-white hover:text-accent transition-colors font-display">hello@aua.agency</a>
              </div>

              <div className="mt-16 md:mt-20 hidden lg:block">
                <div className="w-24 h-24 border border-white/10 rounded-full flex items-center justify-center animate-spin-slow">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 mt-8 md:mt-0">
            <form className="flex flex-col gap-3 md:gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {[
                  { label: "Имя / Компания", type: "text", id: "01" },
                  { label: "Email", type: "email", id: "02" }
                ].map((field) => (
                  <motion.div
                    key={field.id}
                    className="group relative bg-white/[0.02] border border-white/5 p-5 md:p-6 hover:border-white/10 focus-within:border-accent/50 transition-colors duration-300 active:border-accent/30"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: Number(field.id) * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <span className="absolute top-4 right-4 text-[9px] font-mono text-white/10 group-focus-within:text-accent group-hover:text-white/30 transition-colors">
                      [{field.id}]
                    </span>
                    <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      className="w-full bg-transparent text-base font-light text-white outline-none placeholder-white/10 py-1"
                      placeholder="..."
                    />
                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-accent group-focus-within:w-full transition-all duration-500" />
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {[
                  { label: "Телефон", type: "tel", id: "03" },
                  { label: "Бюджет", type: "text", id: "04" }
                ].map((field) => (
                  <motion.div
                    key={field.id}
                    className="group relative bg-white/[0.02] border border-white/5 p-5 md:p-6 hover:border-white/10 focus-within:border-accent/50 transition-colors duration-300 active:border-accent/30"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: Number(field.id) * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <span className="absolute top-4 right-4 text-[9px] font-mono text-white/10 group-focus-within:text-accent group-hover:text-white/30 transition-colors">
                      [{field.id}]
                    </span>
                    <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      className="w-full bg-transparent text-base font-light text-white outline-none placeholder-white/10 py-1"
                      placeholder="..."
                    />
                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-accent group-focus-within:w-full transition-all duration-500" />
                  </motion.div>
                ))}
              </div>

              {[
                { label: "Задача", type: "text", id: "05" },
                { label: "Сроки", type: "text", id: "06" }
              ].map((field) => (
                <motion.div
                  key={field.id}
                  className="group relative bg-white/[0.02] border border-white/5 p-5 md:p-6 hover:border-white/10 focus-within:border-accent/50 transition-colors duration-300 active:border-accent/30"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: Number(field.id) * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="absolute top-4 right-4 text-[9px] font-mono text-white/10 group-focus-within:text-accent group-hover:text-white/30 transition-colors">
                    [{field.id}]
                  </span>
                  <label className="block text-[9px] font-mono text-white/40 uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">
                    {field.label}
                  </label>
                  <textarea
                    rows={field.id === "05" ? 3 : 1}
                    className="w-full bg-transparent text-lg md:text-xl font-display uppercase tracking-tight text-white outline-none placeholder-white/10 resize-none py-1"
                    placeholder="..."
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-accent group-focus-within:w-full transition-all duration-500" />
                </motion.div>
              ))}

              <div className="pt-6 md:pt-8 w-full">
                <button type="submit" className="group relative w-full bg-white border border-white px-8 py-5 md:px-10 md:py-6 overflow-hidden transition-all duration-500 hover:bg-transparent active:scale-[0.98] tap-highlight-transparent">
                  <div className="absolute inset-0 w-full h-full bg-[#050505] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                  <div className="relative z-10 flex items-center justify-center gap-4">
                    <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-black group-hover:text-white transition-colors duration-300">
                      Отправить запрос
                    </span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-black group-hover:text-accent transition-colors duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    >
                      <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* Footer */}
      <footer id="footer" className="w-full bg-[#050505] border-t border-white/5 pt-20 pb-10 px-6 md:px-10 relative overflow-hidden">
        {/* Technical Grid Background (Footer specific) */}
        <div className="absolute inset-x-0 bottom-0 h-full w-full pointer-events-none opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="max-w-[1920px] mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
            {/* Column 1: Logo & Slogan */}
            <div className="md:col-span-4 flex flex-col justify-between h-full">
              <div>
                <h2 className="text-[12vw] md:text-[8vw] font-display font-medium leading-[0.8] tracking-tighter text-white mb-8">
                  AUA.
                </h2>
                <p className="text-white/40 font-light max-w-xs leading-relaxed">
                  Full Cycle Video Production & <br /> Creative Agency
                </p>
              </div>
            </div>

            {/* Column 2: Contacts */}
            <div className="md:col-span-3 flex flex-col gap-8 md:pt-4">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono text-accent uppercase tracking-widest">[ CONTACT ]</span>
                <a href="tel:+998935379705" className="text-2xl text-white hover:text-accent transition-colors font-display">+998 93 537 97 05</a>
                <a href="mailto:hello@aua.agency" className="text-xl text-white/60 hover:text-white transition-colors">hello@aua.agency</a>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono text-accent uppercase tracking-widest">[ LOCATION ]</span>
                <p className="text-white/60 font-light">
                  Tashkent, Uzbekistan <br />
                  Mirzo Ulugbek District
                </p>
              </div>
            </div>

            {/* Column 3: Links */}
            <div className="md:col-span-3 flex flex-col gap-8 md:pt-4">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono text-accent uppercase tracking-widest">[ SOCIALS ]</span>
                <div className="flex flex-col gap-2">
                  {FOOTER_LINKS.map((link) => (
                    <Link key={link.name} href={link.href} className="text-lg text-white/60 hover:text-white transition-colors flex items-center gap-2 group">
                      {link.name}
                      <span className="opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 4: Time/Status */}
            <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end md:pt-4">
              <div className="text-left md:text-right">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse md:ml-auto mb-2" />
                <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">System Online</span>
              </div>

              <div className="text-left md:text-right mt-8 md:mt-0">
                <a
                  href="https://pro-ai.uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/30 hover:text-white transition-colors"
                >
                  <span>Site by Pro-AI</span>
                  <div className="w-2 h-2 bg-white/10 group-hover:bg-accent transition-colors rotate-45" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-white/20 uppercase tracking-widest">
            <span>© 2024 AUA Agency. All rights reserved.</span>
            <div className="flex gap-8">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
            <span>[ V.3.0.1 ]</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
