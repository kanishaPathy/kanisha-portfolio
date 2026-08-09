"use client";

import { motion } from 'framer-motion';

export default function Portfolio() {
  const skills = [
    'Power BI',
    'Microsoft Fabric',
    'SQL',
    'MySQL',
    'ERP Systems',
    'Microsoft Dynamics 365 Business Central',
    'AL',
    'C/AL',
    'DevOps',
    'Data Modeling',
    'ETL',
    'Manufacturing Analytics',
  ];

  const experience = [
    {
      role: 'ERP Systems Administrator & Developer',
      company: 'Kiernan Structural Steel Ltd',
      period: 'Current',
      description:
        'Building ERP reporting solutions, Power BI dashboards, Fabric data models and manufacturing analytics across Strumis, PowerFab and SQL-based sources.',
    },
    {
      role: 'Engineer',
      company: 'Aptean India',
      period: 'Aug 2024 - Dec 2024',
      description: 'Worked on DevOps, C/AL and ERP engineering for enterprise business applications.',
    },
    {
      role: 'Associate Engineer',
      company: 'Aptean India',
      period: 'Aug 2022 - Aug 2024',
      description:
        'Developed and supported Microsoft Dynamics 365 Business Central solutions using AL, C/AL and DevOps practices.',
    },
    {
      role: 'Intern',
      company: 'Aptean India',
      period: 'Dec 2021 - Aug 2022',
      description:
        'Started with AL programming, Microsoft Dynamics 365 Business Central and ERP development fundamentals.',
    },
  ];
  const projects = [
    {
      title: 'Manufacturing Analytics Platform',
      subtitle: 'Power BI, Fabric, SQL, Strumis, PowerFab',
      description:
        'A production analytics workspace for tracking contracts, fabrication process performance, weekly tonnage, completed weight and remaining work.',
      metricOne: 'Weekly tonnes',
      metricTwo: 'Process KPIs',
      metricThree: 'Contract view',
    },
    {
      title: 'Employee Productivity Analytics',
      subtitle: 'Power BI, DAX, ERP Data Modeling',
      description:
        'A productivity reporting layer focused on employee hours, completed quantity, process throughput and validation against native ERP reports.',
      metricOne: 'Hours',
      metricTwo: 'Throughput',
      metricThree: 'Validation',
    },
    {
      title: 'Business Central Development',
      subtitle: 'AL, C/AL, DevOps, ERP Extensions',
      description:
        'ERP customizations, reporting improvements and development support for Microsoft Dynamics 365 Business Central environments.',
      metricOne: 'AL',
      metricTwo: 'C/AL',
      metricThree: 'DevOps',
    },
  ];


  const fadeUp = {
    hidden: { opacity: 0, y: 26 },
    visible: { opacity: 1, y: 0 },
  };


  return (
    <div className="min-h-screen overflow-hidden bg-black text-white selection:bg-cyan-400 selection:text-black">
      <div className="fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[460px] w-[460px] rounded-full bg-violet-500/20 blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.10),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent_40%)]" />
      </div>


      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-sm font-medium tracking-wide text-white">
            Kanisha Balaji
          </a>


          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            <a className="transition hover:text-white" href="#skills">Skills</a>
            <a className="transition hover:text-white" href="#experience">Experience</a>
            <a className="transition hover:text-white" href="#projects">Projects</a>
            <a className="transition hover:text-white" href="#contact">Contact</a>
          </div>

          <a
            href="https://www.linkedin.com/in/kanisha-pathy-venkatapathy-balaji-93b3ab215/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-300/50 hover:bg-cyan-300/10 hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </nav>


      <main id="home" className="mx-auto max-w-7xl px-6">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[86vh] flex-col justify-center py-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
            ERP Systems Administrator & Developer
          </motion.div>
          <h1 className="max-w-6xl text-6xl font-semibold tracking-[-0.06em] text-white md:text-8xl lg:text-9xl">
            Building ERP systems, data platforms and analytics experiences.
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400 md:text-xl">
            I specialize in ERP development, Microsoft Dynamics 365 Business Central, Power BI,
            Microsoft Fabric, SQL and manufacturing analytics. I turn complex operational data into
            reporting systems that are accurate, scalable and useful for decision-making.
          </p>


          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-cyan-200"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-xl transition hover:border-white/30 hover:bg-white/10"
            >
              Contact me
            </a>
          </div>
        </motion.section>


        <motion.section
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-120px' }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="py-24"
        >
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Skills</p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Focused technical stack.</h2>
            </div>
          </div>


          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-5 text-zinc-200 shadow-2xl shadow-black/30 backdrop-blur-2xl"
              >
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute -left-16 -top-16 h-36 w-36 rounded-full bg-cyan-300/20 blur-3xl" />
                  <div className="absolute -bottom-20 right-0 h-36 w-36 rounded-full bg-violet-400/20 blur-3xl" />
                </div>
                <div className="relative flex items-center justify-between">
                  <span>{skill}</span>
                  <span className="text-zinc-600 transition group-hover:text-cyan-300">+</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
        <motion.section
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-120px' }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="py-24"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Experience</p>
          <h2 className="mb-14 text-4xl font-semibold tracking-tight md:text-6xl">Timeline.</h2>
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-300 via-white/20 to-transparent md:left-1/2" />
            <div className="space-y-10">
              {experience.map((item, index) => (
                <motion.div
                  key={`${item.role}-${item.period}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className={`relative grid gap-6 md:grid-cols-2 ${index % 2 === 0 ? '' : 'md:text-right'}`}
                >
                  <div className={`${index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2'} pl-12 md:pl-0`}>
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-7 shadow-2xl shadow-black/30 backdrop-blur-2xl transition hover:border-cyan-300/30">
                      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                        <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-cyan-300/20 blur-3xl" />
                      </div>
                      <div className="relative">
                        <p className="mb-2 text-sm text-cyan-300">{item.period}</p>
                        <h3 className="text-2xl font-semibold">{item.role}</h3>
                        <p className="mt-1 text-zinc-400">{item.company}</p>
                        <p className="mt-4 leading-7 text-zinc-500">{item.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-[10px] top-8 h-4 w-4 rounded-full border border-cyan-300 bg-black shadow-[0_0_25px_rgba(103,232,249,0.8)] md:left-[calc(50%-8px)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
        <motion.section
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-120px' }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="py-24"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Projects</p>
          <h2 className="mb-14 text-4xl font-semibold tracking-tight md:text-6xl">Selected case studies.</h2>
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/30 backdrop-blur-2xl md:p-8"
              >
                <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100">
                  <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-cyan-300/20 blur-[90px]" />
                  <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-violet-400/20 blur-[90px]" />
                </div>
                <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                  <div>
                    <p className="mb-3 text-sm text-cyan-300">{project.subtitle}</p>
                    <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">{project.title}</h3>
                    <p className="mt-5 leading-8 text-zinc-400">{project.description}</p>
                  </div>
                  <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/60 p-4 shadow-2xl shadow-cyan-500/10">
                    <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-4">
                      <span className="h-3 w-3 rounded-full bg-red-400/80" />
                      <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                      <span className="h-3 w-3 rounded-full bg-green-400/80" />
                      <span className="ml-3 text-xs text-zinc-500">project-preview.app</span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {[project.metricOne, project.metricTwo, project.metricThree].map((metric) => (
                        <div key={metric} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                          <p className="text-xs text-zinc-500">Metric</p>
                          <p className="mt-2 text-sm font-medium text-zinc-200">{metric}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-300/15 via-white/[0.04] to-violet-400/15 p-5">
                      <div className="mb-5 flex items-end gap-2">
                        {[45, 70, 52, 88, 64, 92, 76, 96].map((height, barIndex) => (
                          <div
                            key={barIndex}
                            className="w-full rounded-t-lg bg-cyan-300/70 shadow-[0_0_22px_rgba(103,232,249,0.25)]"
                            style={{ height: `${height}px` }}
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="h-24 rounded-xl bg-white/[0.06]" />
                        <div className="h-24 rounded-xl bg-white/[0.06]" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>
        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="py-24"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 shadow-2xl shadow-black/30 backdrop-blur-2xl md:p-12">
            <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-300/20 blur-[100px]" />
            <div className="relative">
              <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Contact</p>
              <h2 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                Let’s build clean ERP and analytics systems.
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
                Available for ERP systems, Power BI, Fabric, SQL and manufacturing analytics opportunities.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://www.linkedin.com/in/kanisha-pathy-venkatapathy-balaji-93b3ab215/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-cyan-200"
                >
                  Connect on LinkedIn
                </a>
                <a
                  href="mailto:your.email@example.com"
                  className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  Email me
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
      <footer className="mx-auto max-w-7xl border-t border-white/10 px-6 py-8 text-sm text-zinc-500">        © 2026 Kanisha Balaji. Built with React, Tailwind CSS and Framer Motion.
      </footer>
    </div>
  );
}