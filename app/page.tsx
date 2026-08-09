
"use client";
import { motion } from "framer-motion";
import { ArrowRight, Gauge, Layers3, Mail, Sparkles } from "lucide-react";
const highlights = [
  "Power BI",
  "Microsoft Fabric",
  "Power Apps",
  "SQL",
  "Python",
  "MongoDB",
  "Business Central",
  "Microsoft Dynamics 365",
  "AL",
  "C/AL",
  "DevOps",
  "Project Management",
  "Engineering",
  "Analytical Skills",
  "Creativity & Innovation",
  "Teamwork",
  "Training",
  "Strumis",
  "PowerFab",
];

const features = [
  {
    icon: "🏭",
    title: "Manufacturing analytics",
    text: "Fabrication progress, tonnage, process visibility and contract performance in one reporting experience.",
  },
  {
    icon: "🗄️",
    title: "ERP data foundations",
    text: "Clean models across ERP, SQL, Strumis, PowerFab and Business Central sources.",
  },
  {
    icon: "📊",
    title: "Power BI delivery",
    text: "Executive-ready dashboards with DAX measures, validation logic and operational drill-through.",
  },
  {
    icon: "⚙️",
    title: "Fabric engineering",
    text: "Lakehouse-ready structures, transformation logic and reporting models for repeatable analytics.",
  },
];

const specs = [
  ["Current role", "ERP Systems Administrator & Developer"],
  ["Company", "Kiernan Structural Steel Ltd"],
  ["Core stack", "Power BI · Fabric · SQL · ERP"],
  ["Domain", "Manufacturing analytics"],
];


const projects = [
  {
    title: "Fabrication Intelligence",
    label: "Power BI / Fabric",
    metric: "Production visibility",
    gradient: "from-orange-500 via-amber-300 to-zinc-950",
  },
  {
    title: "ERP Reporting Layer",
    label: "Business Central / SQL",
    metric: "Reliable source logic",
    gradient: "from-sky-400 via-cyan-200 to-slate-950",
  },
  {
    title: "PowerFab Reconciliation",
    label: "DAX / Validation",
    metric: "Numbers that match operations",
    gradient: "from-violet-300 via-fuchsia-200 to-zinc-950",
  },
];

const skillGroups = [
  {
    group: "Analytics",
    items: ["Power BI", "Microsoft Fabric", "SQL", "Python", "MongoDB"],
  },
  {
    group: "ERP",
    items: ["Business Central", "Dynamics 365", "AL", "C/AL", "Power Apps"],
  },
  {
    group: "Delivery",
    items: ["DevOps", "Project Management", "Engineering", "Training", "Teamwork"],
  },
  {
    group: "Operations",
    items: ["Strumis", "PowerFab", "Analytical Skills", "Creativity & Innovation"],
  },
];

const experience = [
  {
    company: "Kiernan Structural Steel Ltd",
    period: "Current",
    role: "ERP Systems Administrator & Developer",
    text: "Building Power BI dashboards, Microsoft Fabric models and ERP reporting solutions across manufacturing data sources.",
  },
  {
    company: "Aptean India",
    period: "2021 - 2024",
    role: "Engineer / Associate Engineer / Intern",
    text: "Worked on Business Central, AL, C/AL, DevOps and enterprise ERP development.",
  },
];

function GlowOrb() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [-24, 24, -24], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[22%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-500/25 blur-[120px]"
      />
      <motion.div
        animate={{ x: [-24, 24, -24], y: [18, -18, 18] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[38%] h-[360px] w-[360px] rounded-full bg-cyan-400/15 blur-[110px]"
      />
      <motion.div
        animate={{ x: [18, -18, 18], y: [-18, 18, -18] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[5%] left-[12%] h-[340px] w-[340px] rounded-full bg-violet-500/15 blur-[100px]"
      />
    </div>
  );
}

function ProductVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      animate={{ opacity: 1, y: [-8, 8, -8], scale: 1 }}
      transition={{
        opacity: { duration: 0.9 },
        y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: 0.9 },
      }}
      className="relative mx-auto mt-16 flex h-[520px] w-full max-w-5xl items-center justify-center"
    >
      <div className="absolute h-[430px] w-[430px] rounded-[5rem] bg-gradient-to-b from-zinc-600 via-zinc-950 to-black shadow-[0_60px_160px_rgba(0,0,0,0.65)]" />
      <div className="absolute h-[390px] w-[390px] rounded-[4.5rem] border border-white/10 bg-black/35 backdrop-blur-xl" />
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute h-[260px] w-[260px] rounded-full bg-gradient-to-br from-orange-400 via-orange-700 to-black blur-[1px]"
      />
      <div className="absolute h-[170px] w-[170px] rounded-full border border-white/20 bg-black/30 backdrop-blur-md" />
      <motion.div
        whileHover={{ scale: 1.08, rotate: 3 }}
        className="absolute flex h-[130px] w-[130px] items-center justify-center rounded-full bg-white text-black shadow-2xl"
      >
        <Gauge className="h-14 w-14" />
      </motion.div>


      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0, y: [-6, 6, -6] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.25 },
          x: { duration: 0.8, delay: 0.25 },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute left-0 top-20 hidden w-64 rounded-[2rem] border border-white/10 bg-white/8 p-5 text-white backdrop-blur-2xl md:block"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-white/45">Data model</p>
        <p className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
          Clean source logic. Better decisions.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0, y: [6, -6, 6] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.35 },
          x: { duration: 0.8, delay: 0.35 },
          y: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-24 right-0 hidden w-64 rounded-[2rem] border border-white/10 bg-white/8 p-5 text-white backdrop-blur-2xl md:block"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-white/45">Power BI</p>
        <p className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
          Dashboards that reconcile with reality.
        </p>
      </motion.div>
    </motion.div>
  );
}


export default function Portfolio() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black text-white selection:bg-white selection:text-black">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/65 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-sm font-semibold tracking-[-0.02em] text-white/90">
            Kanisha Balaji
          </a>
          <div className="hidden items-center gap-8 text-xs font-medium text-white/60 md:flex">
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#capabilities" className="transition hover:text-white">Capabilities</a>
            <a href="#skills" className="transition hover:text-white">Skills</a>
            <a href="#experience" className="transition hover:text-white">Experience</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </div>
          <a
            href="https://www.linkedin.com/in/kanisha-pathy-venkatapathy-balaji-93b3ab215/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-white/85"
          >
            LinkedIn
          </a>
        </div>
      </nav>


      <section id="top" className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <GlowOrb />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-5xl"
        >
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white/60 backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5" /> ERP Analytics Portfolio
          </p>
          <h1 className="text-6xl font-semibold leading-[0.92] tracking-[-0.08em] md:text-8xl lg:text-[8.8rem]">
            ERP systems.
            <br />
            Engineered for clarity.
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/62 md:text-xl">
            I build manufacturing analytics, Power BI reporting layers and Microsoft Fabric-ready data systems that convert complex ERP operations into clean, trusted insight.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {highlights.map((item) => (
              <motion.span
                key={item}
                whileHover={{ y: -4, scale: 1.04 }}
                className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-white/70 backdrop-blur-xl"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
        <ProductVisual />
      </section>


      <motion.section
        id="capabilities"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl px-6 py-28"
      >
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-orange-300/80">Capabilities</p>
          <h2 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl">
            Built for operational truth.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              whileHover={{ y: -12, scale: 1.025 }}
              className="group flex min-h-[420px] flex-col rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-xl transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.08]"
            >
              <div className="mb-16 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-black shadow-lg transition-transform duration-500 group-hover:scale-110">
                <span className="text-3xl leading-none">{feature.icon}</span>
              </div>
              <h3 className="max-w-full break-words text-[24px] font-semibold leading-tight tracking-[-0.055em]">
                {feature.title}
              </h3>
              <p className="mt-8 text-[17px] leading-8 text-white/50">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>


      <motion.section
        id="skills"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-6 py-28"
      >
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-orange-300/80">Skills</p>
          <h2 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl">
            A full-stack ERP analytics toolkit.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ group, items }, index) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl overflow-hidden">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">{group}</p>
              <div className="mt-8 grid gap-3">
                {items.map((item) => (
                  <div
                    key={item}
                    className="flex min-h-[72px] items-center justify-center rounded-2xl border border-white/10 bg-black/30 px-6 py-4"
                  >
                    <span className="block w-full whitespace-nowrap text-center text-sm font-medium text-white/75">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="work"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-6 py-28"
      >
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-orange-300/80">Selected work</p>
            <h2 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl">
              Reporting experiences with product-level polish.
            </h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white">
            Let’s connect <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.085]"
            >
              <motion.div
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className={`h-80 rounded-[2rem] bg-gradient-to-br ${project.gradient} bg-[length:200%_200%]`}
              />
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">{project.label}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.055em]">{project.title}</h3>
                <p className="mt-3 text-sm text-white/55">{project.metric}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>


      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-6 py-28"
      >
        <div className="grid gap-4 md:grid-cols-4">
          {specs.map(([label, value]) => (
            <motion.div key={label} whileHover={{ y: -8 }} className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">{label}</p>
              <p className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.04em]">{value}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="experience"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-5xl px-6 py-28"
      >
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-orange-300/80">Experience</p>
          <h2 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl">ERP engineering, end to end.</h2>
        </div>
        <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] backdrop-blur-xl">
          {experience.map((item, index) => (
            <motion.div
              key={item.company}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
              className={`grid gap-6 p-8 md:grid-cols-[0.25fr_0.35fr_0.4fr] ${index > 0 ? "border-t border-white/10" : ""}`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">{item.period}</p>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.04em]">{item.role}</h3>
                <p className="mt-2 text-sm text-white/45">{item.company}</p>
              </div>
              <p className="text-sm leading-6 text-white/60">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <footer id="contact" className="relative px-6 py-32 text-center">
        <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-t from-orange-500/20 to-transparent" />
        <div className="relative mx-auto max-w-4xl">
          <motion.div animate={{ y: [-6, 6, -6] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <Layers3 className="mx-auto mb-8 h-12 w-12 text-orange-300" />
          </motion.div>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl">Build sharper ERP intelligence.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
            Available for Power BI, Fabric, SQL, Business Central and manufacturing analytics opportunities.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/kanisha-pathy-venkatapathy-balaji-93b3ab215/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/85"
            >
              LinkedIn
            </a>
            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}