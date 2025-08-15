import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Sprout, Waves, Cloud, Flame, FileText, Calendar, Map, ArrowRight, Sparkles, Download, Mail, LinkIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Minimal, single-file React site you can paste into a Next.js page (app/page.tsx) or a Vite React entry.
// Uses Tailwind utility classes for styling. Replace placeholder text with your details.
// All content is centralized in CONFIG so you can iterate quickly.

const CONFIG = {
  site: {
    title: "Spore School",
    tagline: "Poetic lichen intelligence for public space, pedagogy, and care",
    city: "Treaty 7 & Treaty 6 Territories — Calgary / Edmonton",
    email: "hello@sporeschool.art",
  },
  socials: [
    { label: "Portfolio", href: "https://example.com" },
    { label: "Instagram", href: "https://instagram.com/yourhandle" },
    { label: "GitHub", href: "https://github.com/yourname/spore-school" },
  ],
  downloads: [
    { label: "1-pager (PDF)", href: "/files/spore-school-1pager.pdf" },
    { label: "R&D Dossier (PDF)", href: "/files/spore-school-dossier.pdf" },
    { label: "Tech Rider (PDF)", href: "/files/spore-school-techrider.pdf" },
  ],
  modules: [
    {
      id: "core",
      icon: Sprout,
      title: "Core Narrative & AI System",
      blurb: "Local fine-tuned LLM (Phi-3 mini + LoRA), glyph ethics, TouchDesigner interface, and dataset practice.",
      outputs: ["Local LLM + adapters", "TD interface", "Dataset & ethical framework"],
      venues: ["TOPO", "PHI", "Artist residencies"],
      status: "in training",
      budget: "$6–12k (R&D)"
    },
    {
      id: "glyphs",
      icon: Leaf,
      title: "Lichen Glyph Structures (Public Art)",
      blurb: "Monumental glyph forms (winter-safe), light/sound responsive to live environmental data.",
      outputs: ["3–5 sculptural glyphs", "Lighting + sound"],
      venues: ["Chinook Blast", "Nuit Blanche"],
      status: "concept",
      budget: "$20–60k (materials + build)"
    },
    {
      id: "projection",
      icon: Waves,
      title: "Interactive Projection (EMMEDIA: Particle & Wave)",
      blurb: "Immersive projection with live AI text; visitors draw/gesture to generate care-poems.",
      outputs: ["TD showfile", "Tablet/gesture input", "Sound bed"],
      venues: ["EMMEDIA", "TRUCK", "PAVED"],
      status: "ready to prototype",
      budget: "$5–15k"
    },
    {
      id: "workshops",
      icon: Cloud,
      title: "Spore School Workshops",
      blurb: "Fieldwalks, drawing sessions, data gleaning, feminist posthumanist conversation, climate storytelling.",
      outputs: ["Workshop plan", "Field kits", "Community dataset"],
      venues: ["Libraries", "Schools", "Parks"],
      status: "ongoing",
      budget: "$1–4k / workshop"
    },
    {
      id: "ar",
      icon: Flame,
      title: "Spore Field Edition (AR)",
      blurb: "A walking companion that speaks place-based glyphs in AR; experimental future phase.",
      outputs: ["Prototype app", "Geo-glyphs"],
      venues: ["XR labs", "Digital Futures"],
      status: "future",
      budget: "$15–40k (prototype)"
    },
  ],
  timeline: [
    { when: "Q3 2025", what: "LoRA training + internal demo", icon: Sparkles },
    { when: "Q4 2025", what: "EMMEDIA prototype + community workshop", icon: Calendar },
    { when: "Q1 2026", what: "Public winter glyph installation (Calgary)", icon: Map },
    { when: "Q2 2026", what: "TOPO residency / showcase", icon: Calendar },
  ],
  opportunities: [
    { name: "TOPO Residency", type: "Residency", due: "rolling", fit: ["core", "workshops"] },
    { name: "Chinook Blast (Calgary)", type: "Festival", due: "TBA", fit: ["glyphs"] },
    { name: "EMMEDIA: Particle & Wave", type: "Festival", due: "annual", fit: ["projection"] },
    { name: "Canada Council — Digital Creation", type: "Grant", due: "cycles", fit: ["core", "projection", "workshops"] },
  ],
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-300">
      {children}
    </span>
  );
}

function ModuleCard({ m }: { m: any }) {
  const Icon = m.icon || Leaf;
  return (
    <Card className="rounded-2xl shadow-sm border-zinc-200/60 dark:border-zinc-800/60">
      <CardContent className="p-5">
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5" />
          <h3 className="text-lg font-semibold">{m.title}</h3>
        </div>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">{m.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {m.outputs.map((o: string, i: number) => (
            <Tag key={i}>{o}</Tag>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 text-sm">
          <Tag>{m.status}</Tag>
          <Tag>{m.budget}</Tag>
          <div className="ml-auto flex gap-2">
            {m.venues.map((v: string, i: number) => (
              <Tag key={i}>{v}</Tag>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MatrixCell({ active }: { active: boolean }) {
  return (
    <div className={`h-3 w-3 rounded ${active ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-800"}`} />
  );
}

export default function SporeSchoolSite() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = useMemo(() => {
    if (filter === "all") return CONFIG.modules;
    return CONFIG.modules.filter((m) => m.id === filter || m.venues.map((v:string)=>v.toLowerCase()).includes(filter));
  }, [filter]);

  const FIT = useMemo(() => {
    const keys = CONFIG.modules.map((m) => m.id);
    const rows = CONFIG.opportunities.map((o) => ({
      name: o.name,
      type: o.type,
      due: o.due,
      row: keys.map((k) => o.fit.includes(k)),
    }));
    return { keys, rows };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-950/60 border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Sprout className="w-5 h-5" />
          <span className="font-semibold">{CONFIG.site.title}</span>
          <nav className="ml-auto flex gap-4 text-sm">
            <a href="#modules" className="hover:underline">Modules</a>
            <a href="#timeline" className="hover:underline">Timeline</a>
            <a href="#matrix" className="hover:underline">Opportunities</a>
            <a href="#downloads" className="hover:underline">Downloads</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">{CONFIG.site.title}</h1>
          <p className="mt-3 text-lg text-zinc-700 dark:text-zinc-300 max-w-2xl">{CONFIG.site.tagline}</p>
          <p className="mt-1 text-sm text-zinc-500">{CONFIG.site.city}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="rounded-2xl"><Sparkles className="w-4 h-4 mr-2"/>See Live Demo Plan</Button>
            <Button variant="secondary" className="rounded-2xl"><FileText className="w-4 h-4 mr-2"/>Draft Proposal</Button>
          </div>
        </motion.div>
      </section>

      {/* Modules */}
      <section id="modules" className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-2xl font-semibold">Modules</h2>
          <div className="ml-auto flex gap-2 text-sm">
            <Button size="sm" variant={filter === "all" ? "default" : "secondary"} onClick={() => setFilter("all")}>All</Button>
            {CONFIG.modules.map((m) => (
              <Button key={m.id} size="sm" variant={filter === m.id ? "default" : "secondary"} onClick={() => setFilter(m.id)}>{m.id}</Button>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((m) => <ModuleCard key={m.id} m={m} />)}
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Timeline</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {CONFIG.timeline.map((t, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="p-5 flex items-start gap-3">
                <t.icon className="w-5 h-5 shrink-0 mt-1" />
                <div>
                  <div className="text-sm text-zinc-500">{t.when}</div>
                  <div className="font-medium">{t.what}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Opportunity Fit Matrix */}
      <section id="matrix" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Opportunities ↔ Module Fit</h2>
        <div className="overflow-x-auto rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900">
                <th className="text-left p-3">Opportunity</th>
                <th className="text-left p-3">Type</th>
                <th className="text-left p-3">Due</th>
                {FIT.keys.map((k) => (
                  <th key={k} className="p-3 text-center">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIT.rows.map((r, i) => (
                <tr key={i} className="border-t border-zinc-100 dark:border-zinc-800">
                  <td className="p-3 font-medium">{r.name}</td>
                  <td className="p-3">{r.type}</td>
                  <td className="p-3">{r.due}</td>
                  {r.row.map((active: boolean, j: number) => (
                    <td key={j} className="p-3">
                      <div className="flex justify-center"><MatrixCell active={active} /></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">Downloads</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {CONFIG.downloads.map((d, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="p-5 flex items-center justify-between">
                <div className="font-medium">{d.label}</div>
                <Button variant="secondary" size="sm" className="rounded-2xl">
                  <Download className="w-4 h-4 mr-2"/> Get
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
        <div className="rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 p-6">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">To propose a module, request a workshop, or discuss commissioning a glyph installation, reach out.</p>
          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <Button className="rounded-2xl" asChild>
              <a href={`mailto:${CONFIG.site.email}`}><Mail className="w-4 h-4 mr-2"/>Email</a>
            </Button>
            {CONFIG.socials.map((s, i) => (
              <Button key={i} variant="secondary" className="rounded-2xl" asChild>
                <a href={s.href} target="_blank" rel="noreferrer"><LinkIcon className="w-4 h-4 mr-2"/>{s.label}</a>
              </Button>
            ))}
          </div>
        </div>
        <footer className="py-10 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Spore School — ecological AI by Sylva Boreas. All rights reserved.
        </footer>
      </section>
    </div>
  );
}
