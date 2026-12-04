import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Award,
  Code,
  Cpu,
  ShieldCheck,
  Globe,
  Database,
  Server,
  Cloud,
  Layers,
  CheckCircle2,
  FileText,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';
import LegalDisclaimer from '../components/common/LegalDisclaimer';

export const AboutPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'cloud' | 'tech'>('pipeline');

  const pipelineStages = [
    {
      id: 'step1',
      number: '01',
      title: 'Citizen Input & Audio',
      tech: 'Web Speech API / Bhashini',
      desc: 'Citizen inputs grievance via voice, text, or document in English, Hindi, or regional Indic languages.',
      icon: Globe,
      color: 'border-[#e6c97a] bg-[#fdf6e4] text-[#8a5a00]'
    },
    {
      id: 'step2',
      number: '02',
      title: 'Zero-Knowledge PII Scrub',
      tech: 'Client-Side Regex / Entropy',
      desc: 'Aadhaar (12-digit), PAN, Phone, UPI IDs, and Bank numbers are sanitized in browser memory before transit.',
      icon: ShieldCheck,
      color: 'border-emerald-200 bg-emerald-50 text-emerald-700'
    },
    {
      id: 'step3',
      number: '03',
      title: 'Frontend Edge Delivery',
      tech: 'Vercel Edge Global CDN',
      desc: 'Serves React 18 + TypeScript SPA with low latency via nyayasetu.harshjha.me.',
      icon: Cloud,
      color: 'border-blue-200 bg-blue-50 text-blue-700'
    },
    {
      id: 'step4',
      number: '04',
      title: 'Dual-Engine Intelligence',
      tech: 'Google Gemini 2.0 + Local Engine',
      desc: 'Maps disputes to BNS 2023, IT Act, and CPA sections with a deterministic local fallback engine for 100% uptime.',
      icon: Cpu,
      color: 'border-purple-200 bg-purple-50 text-purple-700'
    },
    {
      id: 'step5',
      number: '05',
      title: 'Backend API Microservice',
      tech: 'Render Docker + Python 3.11 FastAPI',
      desc: 'Microservice hosting REST endpoints (/api/v1/legal/analyze, /api/v1/pii/redact, /api/v1/health).',
      icon: Server,
      color: 'border-teal-200 bg-teal-50 text-teal-700'
    },
    {
      id: 'step6',
      number: '06',
      title: 'Persistent Schema & RLS',
      tech: 'Supabase PostgreSQL Blueprint',
      desc: 'Relational tables and Row-Level Security schema defined in supabase/schema.sql.',
      icon: Database,
      color: 'border-indigo-200 bg-indigo-50 text-[#0f1c3f]'
    },
    {
      id: 'step7',
      number: '07',
      title: 'Court Notice & PDF Engine',
      tech: 'Pure Client jsPDF Vectorizer',
      desc: 'Renders formal 15-day statutory demand notices directly in browser memory without server upload.',
      icon: FileText,
      color: 'border-[#e6c97a] bg-[#fdf6e4] text-[#8a5a00]'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Live System Architecture & SIH 2026 | NyayaSetu</title>
        <meta
          name="description"
          content="Explore the live system architecture, cloud deployment blueprints (Vercel, Render, Supabase), and tech stack powering NyayaSetu."
        />
      </Helmet>

      <div className="min-h-screen py-14 bg-[#faf9f5] text-[#141413] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-14 relative z-10">
          
          {/* Header Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#8a5a00] font-mono text-[11px] font-bold uppercase tracking-wider border border-[#e6c97a] shadow-sm">
              <Award className="w-4 h-4 text-[#c28b19]" />
              <span>Smart India Hackathon 2026 • System Architecture</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#141413] font-sans tracking-[-0.025em] leading-tight">
              NyayaSetu System Blueprint & Cloud Architecture
            </h1>
            <p className="text-base text-[#6c6a64] leading-relaxed max-w-3xl mx-auto">
              A high-availability, privacy-first legal technology platform fulfilling <strong className="text-[#141413]">Article 39A of the Constitution of India</strong> (Equal Justice & Free Legal Aid).
            </p>
          </motion.div>

          {/* Interactive Navigation Tabs */}
          <div className="flex items-center justify-center">
            <div className="flex flex-wrap justify-center items-center gap-1.5 p-1.5 rounded-full bg-[#f5f0e8] border border-[#e6dfd8] shadow-sm">
              <button
                onClick={() => setActiveTab('pipeline')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all ${
                  activeTab === 'pipeline'
                    ? 'bg-[#0f1c3f] text-white shadow-sm'
                    : 'text-[#6c6a64] hover:text-[#141413]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>End-to-End Pipeline</span>
              </button>

              <button
                onClick={() => setActiveTab('cloud')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all ${
                  activeTab === 'cloud'
                    ? 'bg-[#0f1c3f] text-white shadow-sm'
                    : 'text-[#6c6a64] hover:text-[#141413]'
                }`}
              >
                <Cloud className="w-4 h-4" />
                <span>Vercel • Render • Supabase</span>
              </button>

              <button
                onClick={() => setActiveTab('tech')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all ${
                  activeTab === 'tech'
                    ? 'bg-[#0f1c3f] text-white shadow-sm'
                    : 'text-[#6c6a64] hover:text-[#141413]'
                }`}
              >
                <Code className="w-4 h-4" />
                <span>Languages & Stack Matrix</span>
              </button>
            </div>
          </div>

          {/* TAB 1: Pipeline Flow */}
          {activeTab === 'pipeline' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-[#141413]">
                  7-Stage End-to-End Data & Reasoning Flow
                </h2>
                <p className="text-xs sm:text-sm text-[#6c6a64] mt-1">
                  How natural language grievances flow through zero-knowledge security, edge delivery, legal AI, and client-side document export.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pipelineStages.map((stage, idx) => (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-3xl bg-white border border-[#e6dfd8] hover:border-[#b88214]/50 shadow-glass hover:shadow-glass-hover flex flex-col justify-between transition-all group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-bold text-[#d4cbc0] group-hover:text-[#0f1c3f] font-mono tabular-nums transition-colors">
                          {stage.number}
                        </span>
                        <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${stage.color} group-hover:scale-105 transition-transform`}>
                          <stage.icon className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="text-base font-bold text-[#141413] mb-1.5">
                        {stage.title}
                      </h3>
                      <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#faf9f5] text-[11px] font-mono text-[#8a5a00] border border-[#e6dfd8] mb-3">
                        {stage.tech}
                      </div>
                      <p className="text-xs text-[#6c6a64] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 2: Cloud Infrastructure */}
          {activeTab === 'cloud' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-[#141413]">
                  Multi-Cloud Infrastructure Ecosystem
                </h2>
                <p className="text-xs sm:text-sm text-[#6c6a64] mt-1">
                  Cloud topology leveraging edge CDNs, containerized microservices, and row-secured PostgreSQL schema.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {/* 1. Vercel Card */}
                <div className="p-7 rounded-3xl bg-white border border-[#e6dfd8] hover:border-blue-300 shadow-glass space-y-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
                        <Cloud className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        Frontend Edge
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#141413]">
                      Vercel Edge Global CDN
                    </h3>
                    <p className="text-xs font-mono text-[#8a5a00] mt-1 break-all">
                      https://nyayasetu.harshjha.me/
                    </p>
                    <ul className="text-xs text-[#3d3d3a] space-y-2.5 mt-4 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>Sub-50ms edge caching across Indian POPs.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>Automated CI/CD synced with GitHub <code className="font-mono">main</code>.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>Brotli compression, HTTP/3, and automatic TLS 1.3.</span>
                      </li>
                    </ul>
                  </div>

                  <a
                    href="https://nyayasetu.harshjha.me/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold border border-blue-200 transition-colors"
                  >
                    <span>View Live Edge Domain</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* 2. Render Card */}
                <div className="p-7 rounded-3xl bg-white border border-[#e6dfd8] hover:border-teal-300 shadow-glass space-y-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                        <Server className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                        Backend Docker
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#141413]">
                      Render Cloud Microservice
                    </h3>
                    <p className="text-xs font-mono text-[#8a5a00] mt-1 break-all">
                      Python 3.11+ FastAPI Container
                    </p>
                    <ul className="text-xs text-[#3d3d3a] space-y-2.5 mt-4 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        <span>Containerized Python 3.11+ FastAPI runtime on Linux Docker.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        <span>Uvicorn ASGI server with Pydantic v2 validation schemas.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        <span>Endpoints for legal analysis, PII redaction, and health checks.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="py-2.5 px-3 rounded-full bg-teal-50 text-teal-800 text-xs font-mono border border-teal-200 text-center">
                    /api/v1/health • FastAPI ASGI
                  </div>
                </div>

                {/* 3. Supabase Card */}
                <div className="p-7 rounded-3xl bg-white border border-[#e6dfd8] hover:border-emerald-300 shadow-glass space-y-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                        <Database className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        PostgreSQL DB
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#141413]">
                      Supabase Managed Database
                    </h3>
                    <p className="text-xs font-mono text-[#8a5a00] mt-1 break-all">
                      PostgreSQL Schema (RLS Configured)
                    </p>
                    <ul className="text-xs text-[#3d3d3a] space-y-2.5 mt-4 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>Enforces Row-Level Security (RLS) policies on tables.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>Normalized tables for triage records, mapped statutes & drafts.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>Designed for redacted, PII-scrubbed records only.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="py-2.5 px-3 rounded-full bg-emerald-50 text-emerald-800 text-xs font-mono border border-emerald-200 text-center">
                    🔒 Zero Unmasked PII Schema
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: Tech Stack Matrix */}
          {activeTab === 'tech' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-[#141413]">
                  Programming Languages & Frameworks Matrix
                </h2>
                <p className="text-xs sm:text-sm text-[#6c6a64] mt-1">
                  Full-stack breakdown of languages, libraries, and design tokens powering NyayaSetu.
                </p>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-[#e6dfd8] bg-white shadow-glass">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f5f0e8] text-[#6c6a64] font-mono text-[11px] uppercase tracking-wider border-b border-[#e6dfd8]">
                    <tr>
                      <th className="py-4 px-5 font-bold">Technology / Language</th>
                      <th className="py-4 px-5 font-bold">Stack Layer</th>
                      <th className="py-4 px-5 font-bold">Key Architectural Responsibility</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe6df] text-xs sm:text-sm">
                    <tr className="hover:bg-[#faf9f5] transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0f1c3f] font-mono flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                        TypeScript / React 18
                      </td>
                      <td className="py-4 px-5 text-[#6c6a64]">Frontend SPA & Engine</td>
                      <td className="py-4 px-5 text-[#3d3d3a]">Type-safe UI components, state providers, client-side PII regex redactor, and local fallback engine.</td>
                    </tr>

                    <tr className="hover:bg-[#faf9f5] transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0f1c3f] font-mono flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                        Python 3.11+ / FastAPI
                      </td>
                      <td className="py-4 px-5 text-[#6c6a64]">Backend Microservice</td>
                      <td className="py-4 px-5 text-[#3d3d3a]">ASGI REST endpoints, Pydantic v2 data validation, and server-side PII scrubbing service.</td>
                    </tr>

                    <tr className="hover:bg-[#faf9f5] transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0f1c3f] font-mono flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                        PostgreSQL / SQL
                      </td>
                      <td className="py-4 px-5 text-[#6c6a64]">Database Layer</td>
                      <td className="py-4 px-5 text-[#3d3d3a]">Relational schema for triage records, mapped statutes, and notice metadata inside Supabase.</td>
                    </tr>

                    <tr className="hover:bg-[#faf9f5] transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0f1c3f] font-mono flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
                        TailwindCSS / Design Tokens
                      </td>
                      <td className="py-4 px-5 text-[#6c6a64]">Design System</td>
                      <td className="py-4 px-5 text-[#3d3d3a]">Editorial Ivory & Judicial Navy light theme tokens, Inter + Playfair Display + JetBrains Mono typography.</td>
                    </tr>

                    <tr className="hover:bg-[#faf9f5] transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0f1c3f] font-mono flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                        Google Gemini 2.0 Flash
                      </td>
                      <td className="py-4 px-5 text-[#6c6a64]">AI Legal Reasoning</td>
                      <td className="py-4 px-5 text-[#3d3d3a]">Structured JSON legal triage, BNS 2023 statute extraction, and dispute summarization.</td>
                    </tr>

                    <tr className="hover:bg-[#faf9f5] transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0f1c3f] font-mono flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                        jsPDF & Web Speech API
                      </td>
                      <td className="py-4 px-5 text-[#6c6a64]">Client Utilities</td>
                      <td className="py-4 px-5 text-[#3d3d3a]">Client-side PDF demand notice export and native Indic browser SpeechRecognition / SpeechSynthesis.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          <LegalDisclaimer />
        </div>
      </div>
    </>
  );
};
export default AboutPage;
