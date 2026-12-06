import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Droplets, Snowflake, Sprout } from "lucide-react";
import { Link } from "react-router";
import { Lottie } from "lottie-react";
import landscape from "../../assets/landscape.webp";

const EASE = [0.22, 1, 0.36, 1] as const;

const NETWORK_LOTTIE = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 180,
  w: 320,
  h: 320,
  nm: "AgriNetwork",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Links",
      sr: 1,
      ks: {
        o: { a: 0, k: 45 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [160, 160, 0], e: [160, 152, 0] },
            { t: 90, s: [160, 152, 0], e: [160, 160, 0] },
            { t: 180, s: [160, 160, 0] },
          ],
        },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "sh",
          ks: {
            a: 0,
            k: {
              i: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
              o: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
              v: [[-90, -55], [-20, -90], [65, -40], [35, 55], [-55, 45]],
              c: true,
            },
          },
        },
        {
          ty: "st",
          c: { a: 0, k: [0.122, 0.302, 0.212, 1] },
          o: { a: 0, k: 60 },
          w: { a: 0, k: 1.5 },
        },
      ],
    },
    ...[
      { x: -90, y: -55, r: 10, d: 0 },
      { x: -20, y: -90, r: 13, d: 20 },
      { x: 65, y: -40, r: 11, d: 45 },
      { x: 35, y: 55, r: 14, d: 15 },
      { x: -55, y: 45, r: 9, d: 35 },
    ].map((n, idx) => ({
      ddd: 0,
      ind: idx + 2,
      ty: 4,
      nm: `Node-${idx}`,
      sr: 1,
      ks: {
        o: { a: 0, k: 90 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [160 + n.x, 160 + n.y, 0], e: [160 + n.x, 152 + n.y, 0] },
            { t: 90, s: [160 + n.x, 152 + n.y, 0], e: [160 + n.x, 160 + n.y, 0] },
            { t: 180, s: [160 + n.x, 160 + n.y, 0] },
          ],
        },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [n.r, n.r] } },
        { ty: "fl", c: { a: 0, k: [0.776, 0.949, 0.42, 1] }, o: { a: 0, k: 95 } },
        { ty: "st", c: { a: 0, k: [0.122, 0.302, 0.212, 1] }, o: { a: 0, k: 45 }, w: { a: 0, k: 1.5 } },
      ],
    })),
  ],
};

const LINE_ONE = ["Agriculture", "de précision."];
const LINE_TWO = ["Meilleure", "décision."];

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 48]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-white"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[540px] w-[540px] rounded-full blur-[85px] opacity-35 md:opacity-95"
        style={{ background: "radial-gradient(circle, rgba(198,242,107,0.72) 0%, rgba(132,204,22,0.26) 44%, transparent 74%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-[560px] w-[560px] rounded-full blur-[85px] opacity-35 md:opacity-95"
        style={{ background: "radial-gradient(circle, rgba(198,242,107,0.75) 0%, rgba(132,204,22,0.28) 44%, transparent 74%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-30 md:opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(31,77,54,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,77,54,0.13) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse 95% 80% at 50% 25%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 95% 80% at 50% 25%, black 30%, transparent 100%)",
        }}
        aria-hidden
      />

      <div className="pointer-events-none absolute left-4 top-28 hidden h-[300px] w-[300px] xl:block" aria-hidden>
        <Lottie src={NETWORK_LOTTIE} loop={!reduce} autoplay={!reduce} className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute right-4 top-28 hidden h-[300px] w-[300px] xl:block" aria-hidden>
        <Lottie src={NETWORK_LOTTIE} loop={!reduce} autoplay={!reduce} className="h-full w-full -scale-x-100" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 pt-[108px] pb-8 text-center md:px-6 md:pt-[148px] md:pb-10">
        <h1 className="text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1.04] tracking-tight text-[#161616]">
          <span className="inline-flex flex-wrap justify-center gap-x-[0.26em]">
            {LINE_ONE.map((word, idx) => (
              <motion.span
                key={word}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <br />
          <span className="inline-flex flex-wrap justify-center gap-x-[0.26em]">
            {LINE_TWO.map((word, idx) => {
              const isAccent = word === "décision.";
              return (
                <motion.span
                  key={word}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16 + idx * 0.08, ease: EASE }}
                  className={
                    isAccent
                      ? "bg-gradient-to-r from-[var(--primary-dark)] to-[#4d7c0f] bg-clip-text text-transparent"
                      : ""
                  }
                >
                  {word}
                </motion.span>
              );
            })}
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
          className="mt-6 max-w-[60ch] text-[15px] leading-[1.6] text-neutral-600 md:text-[17px]"
        >
          Gérez vos parcelles agricoles avec précision grâce aux données en temps réel, au suivi continu et à des outils conçus pour chaque parcelle.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            to="/signup"
            className="btn-primary-glass inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4d36]"
          >
            Demander une démo
          </Link>

          <a
            href="#solutions"
            className="btn-secondary-glass group inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2.5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6f26b]"
          >
            <span>Explorer les solutions</span>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] transition-transform duration-200 group-hover:rotate-45"
              aria-hidden
            >
              <ArrowUpRight className="h-4 w-4 text-white" strokeWidth={2.2} />
            </span>
          </a>
        </motion.div>
      </div>

      <div className="relative min-h-[340px] flex-1 overflow-hidden md:min-h-[430px]">
        <motion.div style={{ y: photoY }} className="absolute inset-0 -top-6 -bottom-6">
          <img
            src={landscape}
            alt="Rangs de cultures s'étendant vers une ligne d'arbres à l'heure dorée"
            fetchPriority="high"
            draggable={false}
            className="h-full w-full object-cover object-bottom"
          />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[44%]"
          style={{
            background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.82) 22%, rgba(255,255,255,0) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1220px] flex-col justify-end gap-2.5 px-4 pb-6 pt-20 md:flex-row md:items-end md:justify-between md:gap-3 md:px-10 md:pb-10 md:pt-28">
          <motion.div
            initial={{ y: 0 }}
            animate={reduce ? undefined : { y: -6 }}
            transition={{ duration: 3.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            className="will-change-transform md:w-[250px]"
          >
            <div className="transform-gpu rounded-2xl border border-white/35 bg-[#0f2418]/45 p-4 text-left text-white shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-md">
              <div className="flex items-center justify-between text-xs font-medium text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <Droplets className="h-4 w-4 text-[#c6f26b]" /> Humidité du sol
                </span>
                <span className="font-bold text-[#c6f26b] kpi-num">62 %</span>
              </div>
              <svg viewBox="0 0 180 40" className="mt-2.5 h-9 w-full" aria-hidden>
                <path
                  d="M2 30 C 30 28, 45 18, 72 22 C 98 26, 120 10, 146 14 C 162 16, 170 9, 178 8"
                  fill="none"
                  stroke="#c6f26b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 0 }}
            animate={reduce ? undefined : { y: -6 }}
            transition={{ duration: 4.1, delay: 0.4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            className="will-change-transform md:w-[250px]"
          >
            <div className="transform-gpu rounded-2xl border border-white/35 bg-[#0f2418]/45 p-4 text-left text-white shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-md">
              <div className="flex items-center justify-between text-xs font-medium text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <Sprout className="h-4 w-4 text-[#c6f26b]" /> Santé des cultures (NDVI)
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-white kpi-num">
                0,78 <span className="text-xs font-semibold text-[#c6f26b]">Vigueur optimale</span>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 0 }}
            animate={reduce ? undefined : { y: -6 }}
            transition={{ duration: 4.5, delay: 0.8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            className="will-change-transform md:w-[250px]"
          >
            <div className="transform-gpu rounded-2xl border border-white/35 bg-[#0f2418]/45 p-4 text-left text-white shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#fef08a]">
                <Snowflake className="h-4 w-4 shrink-0" /> Alerte météo
              </div>
              <p className="mt-1.5 text-sm font-semibold text-white">Gel prévu dans 48 h</p>
              <p className="mt-0.5 text-[11px] text-white/85">Protection nocturne conseillée</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
