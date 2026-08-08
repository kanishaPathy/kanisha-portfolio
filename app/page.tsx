"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Database,
  Factory,
  Workflow,
} from "lucide-react";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-7xl mx-auto px-6 py-32">
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-7xl font-bold"
        >
          Kanisha Balaji
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl text-zinc-400 mt-4"
        >
          ERP Systems Administrator & Developer
        </motion.p>

        <div className="flex gap-4 mt-8">
          <a
            href="https://www.linkedin.com/in/kanisha-pathy-venkatapathy-balaji-93b3ab215/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-black rounded-xl font-medium hover:scale-105 transition"
          >
            LinkedIn Profile
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          
          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 border border-zinc-800 rounded-3xl"
          >
            <BarChart3 size={40} />
            <h2 className="text-2xl font-semibold mt-4">
              Business Intelligence
            </h2>
            <p className="text-zinc-400 mt-2">
              Power BI, DAX, KPI Reporting, Executive Dashboards
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 border border-zinc-800 rounded-3xl"
          >
            <Factory size={40} />
            <h2 className="text-2xl font-semibold mt-4">
              ERP & Manufacturing
            </h2>
            <p className="text-zinc-400 mt-2">
              Strumis, PowerFab, Manufacturing Analytics
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 border border-zinc-800 rounded-3xl"
          >
            <Database size={40} />
            <h2 className="text-2xl font-semibold mt-4">
              Data Engineering
            </h2>
            <p className="text-zinc-400 mt-2">
              SQL, MySQL, Microsoft Fabric, ETL Pipelines
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 border border-zinc-800 rounded-3xl"
          >
            <Workflow size={40} />
            <h2 className="text-2xl font-semibold mt-4">
              Automation & Governance
            </h2>
            <p className="text-zinc-400 mt-2">
              Gateway Management, Refresh Automation, Governance
            </p>
          </motion.div>

        </div>
      </section>
    </main>
  );
}