"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const PROMO_CODE = 'SIGGASIA26NCA100';

const CERT_RANKINGS = [
  {
    rank: 1,
    code: 'NCA-AMAD',
    name: 'AI Model and Application Development',
    score: '10/10',
    badge: 'Best Fit',
    meta: 'Associate · 60 minutes · USD 125 (Free with voucher)',
    summary:
      'Covers AI agents, MCP, RAG, model customization, inference optimization, data pipelines, and enterprise AI deployment.',
    highlight: true,
    accent: 'emerald',
  },
  {
    rank: 2,
    code: 'NCA-GENL',
    name: 'Generative AI LLMs',
    score: '9.5/10',
    badge: 'Research & LLMs',
    meta: 'Associate · 60 minutes · USD 125 (Free with voucher)',
    summary:
      'Particularly relevant for Master\u2019s research, LLM applications, prompt engineering, and machine learning workflows.',
    highlight: false,
    accent: 'teal',
  },
  {
    rank: 3,
    code: 'NCA-ADS',
    name: 'Accelerated Data Science',
    score: '9/10',
    badge: 'Data Pipelines',
    meta: 'Associate · 60 minutes · USD 125 (Free with voucher)',
    summary:
      'Strong match for data engineering, GPU-accelerated ETL, and data analytics career ambitions.',
    highlight: false,
    accent: 'sky',
  },
  {
    rank: 4,
    code: 'NCA-GENM',
    name: 'Generative AI Multimodal',
    score: '8/10',
    badge: 'Vision & Audio',
    meta: 'Associate · 60 minutes · USD 125 (Free with voucher)',
    summary:
      'Suitable for vision-language models, image processing, and cross-modal AI applications across text, image, and audio.',
    highlight: false,
    accent: 'indigo',
  },
  {
    rank: 5,
    code: 'NCA-AIIO',
    name: 'AI Infrastructure and Operations',
    score: '7.5/10',
    badge: 'GPU Infra',
    meta: 'Associate · 60 minutes · USD 125 (Free with voucher)',
    summary:
      'More focused on GPU cluster infrastructure, networking, and AI data centre operations.',
    highlight: false,
    accent: 'slate',
  },
];

const AMAD_EXPERIENCE_MAP = [
  {
    topic: 'Multi-agent orchestration',
    experience: 'GTSLLM, Hermes, DAWorks, GDE Claw',
  },
  {
    topic: 'MCP and tool integration',
    experience: 'Agentic AI development',
  },
  {
    topic: 'Model inference and quantization',
    experience: 'Ollama and local LLMs',
  },
  {
    topic: 'Data processing and ETL',
    experience: 'Huawei KPI automation',
  },
  {
    topic: 'Model evaluation',
    experience: 'Master\u2019s research',
  },
  {
    topic: 'Enterprise AI deployment',
    experience: 'FDE career transition',
  },
  {
    topic: 'Observability and governance',
    experience: 'Agent QA and audit workflows',
  },
];

const AMAD_EXAM_FORMAT = [
  { item: 'Exam duration', details: '60 minutes' },
  { item: 'Questions', details: '50\u201360 multiple choice' },
  { item: 'Practical examination', details: 'No (theory & scenario-based MCQs)' },
  { item: 'Normal price', details: 'USD 125' },
  { item: 'Promotional price', details: 'Free ($0.00), when voucher is accepted' },
  { item: 'Certification validity', details: '2 years' },
  { item: 'Credential', details: 'Digital badge and optional certificate' },
];

export default function NvidiaAssociateCertContent() {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROMO_CODE;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="prose lg:prose-xl max-w-none text-slate-900 dark:text-slate-100 pb-20">
      {/* Hero Banner Section */}
      <div className="mb-12 p-8 md:p-12 rounded-[2.5rem] border border-emerald-200 dark:border-emerald-900 bg-gradient-to-br from-emerald-50 via-white to-lime-50/60 dark:from-emerald-950/40 dark:via-slate-900 dark:to-lime-950/30 shadow-2xl overflow-hidden relative">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold tracking-widest uppercase mb-6">
            <span>🟢</span>
            <span>SIGGRAPH Asia 2026 • KLCC, Kuala Lumpur</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black mt-2 mb-6 text-slate-900 dark:text-white leading-[1.15] tracking-tight">
            Get a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-lime-600 dark:from-emerald-400 dark:via-green-400 dark:to-lime-400">
              100% Free NVIDIA-Certified Associate Exam
            </span>{' '}
            (USD 125 &rarr; $0)
          </h2>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed mb-8">
            With NVIDIA participating in <strong>SIGGRAPH Asia 2026</strong> at{' '}
            <strong>KLCC, Kuala Lumpur (1&ndash;4 December 2026)</strong>, there is a working
            promotional voucher that waives the full <strong>USD 125</strong> exam fee for
            NVIDIA-Certified Associate certifications. Here is the verified checkout walkthrough,
            how to pick the right exam for an AI/FDE career, and my 2027 certification roadmap.
          </p>

          {/* Quick Stat Pill Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-300">
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold block text-base">
                💰 100% OFF
              </span>
              USD 125 &rarr; $0.00
            </div>
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
              <span className="text-amber-600 dark:text-amber-400 font-bold block text-base">
                ⏳ 7 Dec 2026
              </span>
              Redemption Deadline
            </div>
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
              <span className="text-blue-600 dark:text-blue-400 font-bold block text-base">
                📅 Up to 60 Days
              </span>
              Exam Prep Window
            </div>
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
              <span className="text-purple-600 dark:text-purple-400 font-bold block text-base">
                🏆 2 Years Valid
              </span>
              Official Digital Badge
            </div>
          </div>
        </div>

        {/* Ambient Blur Circles */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 dark:bg-emerald-500/20 rounded-full -mr-28 -mt-28 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-lime-500/10 dark:bg-lime-500/20 rounded-full -ml-28 -mb-28 blur-[100px] pointer-events-none"></div>
      </div>

      {/* Promo Code Card */}
      <div className="my-10 p-6 md:p-8 rounded-3xl bg-slate-900 dark:bg-slate-950 text-white border border-emerald-500/40 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-56 h-56 bg-emerald-500/15 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 mb-2 mt-0">
              NVIDIA Certification Promotion • Verified Working
            </p>
            <h3 className="text-2xl md:text-3xl font-black text-white m-0 mb-2">
              100% OFF NVIDIA-Certified Associate Exams
            </h3>
            <p className="text-sm md:text-base text-slate-300 m-0">
              Redeem by <strong className="text-white">7 December 2026</strong> (6 days left) &bull;
              Schedule up to <strong className="text-white">60 days</strong> ahead &bull; Confirm{' '}
              <strong className="text-emerald-400">Amount Due: $0.00</strong> at checkout.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-800 border border-emerald-500/50">
              <code className="text-emerald-300 font-mono font-bold text-base md:text-lg tracking-wider bg-transparent p-0">
                {PROMO_CODE}
              </code>
              <button
                type="button"
                onClick={handleCopyCode}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <a
              href="https://www.nvidia.com/en-us/learn/certification/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white text-slate-900 font-bold text-sm hover:bg-emerald-50 transition-colors no-underline shadow-md"
            >
              Official NVIDIA Portal &rarr;
            </a>
          </div>
        </div>
      </div>

      {/* Intro Hook */}
      <p className="text-xl leading-relaxed text-slate-700 dark:text-slate-200 font-normal">
        When a <strong>100% off NVIDIA certification voucher</strong> started circulating around{' '}
        <strong>SIGGRAPH Asia 2026</strong> in Kuala Lumpur, my first instinct was healthy
        skepticism: was the promotion legitimate, was the code still active, and was it restricted
        only to conference badge holders?
      </p>
      <p>
        I confirmed two things right away: first, NVIDIA is officially participating in{' '}
        <strong>SIGGRAPH Asia 2026 at KLCC, Kuala Lumpur (1&ndash;4 December 2026)</strong> and
        regularly runs official certification discount campaigns. Second, I tested the promo code{' '}
        <code>{PROMO_CODE}</code> directly on NVIDIA&apos;s official Certiverse registration portal
        myself &mdash; and watched the <strong>$125.00 checkout total drop straight to $0.00</strong>{' '}
        with no payment required.
      </p>

      {/* Caution Callout */}
      <div className="p-6 rounded-2xl border-l-4 border-amber-500 bg-amber-50/80 dark:bg-amber-950/30 text-slate-800 dark:text-amber-100 my-8 shadow-sm">
        <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300 text-lg mb-2">
          <span>⚠️</span>
          <span>Redeem Before 7 December 2026 &amp; Verify $0.00 Checkout</span>
        </div>
        <p className="text-base m-0 leading-relaxed">
          You have <strong>six days left</strong> to redeem the voucher (deadline:{' '}
          <strong>7 December 2026</strong>). Always register through{' '}
          <a
            href="https://www.nvidia.com/en-us/learn/certification/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-900 dark:text-amber-200 underline font-semibold"
          >
            NVIDIA&apos;s official certification website
          </a>{' '}
          and confirm that <strong>Amount Due shows $0.00</strong> before clicking{' '}
          <em>Accept and Continue</em>. Promotional codes can be capped or restricted to event
          allocations at any time.
        </p>
      </div>

      {/* Step-by-Step Redemption Walkthrough */}
      <h2 className="text-3xl font-extrabold mt-16 mb-4 text-slate-900 dark:text-white">
        Step-by-Step: How to Redeem Your Free NVIDIA Associate Exam
      </h2>
      <p>
        The entire registration flow takes less than five minutes. Even better, you get an{' '}
        <strong>exam preparation window of up to 60 days</strong>, so you can lock in your free seat
        today and schedule the exam for <strong>January 2027</strong>.
      </p>

      <div className="relative border-l-2 border-emerald-500/30 dark:border-emerald-400/20 pl-6 ml-4 space-y-10 my-10">
        {/* Step 1 */}
        <div className="relative">
          <div className="absolute -left-[35px] top-0 h-6 w-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">
            1
          </div>
          <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Browse the NVIDIA-Certified Associate Catalogue
          </h4>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Go to the{' '}
            <a
              href="https://www.nvidia.com/en-us/learn/certification/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 font-semibold underline"
            >
              Official NVIDIA Certification page
            </a>{' '}
            and scroll to the <strong>NVIDIA-Certified Associate</strong> section. Each Associate
            exam normally costs <strong>$125</strong> and runs for <strong>1 hour</strong> &mdash;
            including <strong>Generative AI LLM (NCA-GENL)</strong>,{' '}
            <strong>Generative AI Multimodal (NCA-GENM)</strong>,{' '}
            <strong>AI Model and Application Development (NCA-AMAD)</strong>, and{' '}
            <strong>Accelerated Data Science (NCA-ADS)</strong>.
          </p>
          <div className="my-6 flex flex-col items-center">
            <Image
              src="/blog/nvidia-associate-certificate/nvidia-website.PNG"
              alt="NVIDIA-Certified Associate certification catalogue showing NCA-GENL, NCA-GENM, and NCA-AMAD at $125 each"
              width={1920}
              height={1029}
              className="rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full h-auto"
              priority
            />
            <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-3">
              NVIDIA&apos;s official Certification portal listing Associate exams ($125, 1 hour each).
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="relative">
          <div className="absolute -left-[35px] top-0 h-6 w-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">
            2
          </div>
          <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Open Your Chosen Exam &amp; Click &quot;Register for Exam&quot;
          </h4>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Click into the certification track you want (check my career-fit ranking below if you
            are torn between <code>NCA-AMAD</code>, <code>NCA-GENL</code>, and <code>NCA-ADS</code>
            ), review the <strong>Exam Preparation</strong> tab, and hit the green{' '}
            <strong>Register for Exam</strong> button. This redirects you to{' '}
            <strong>Certiverse</strong>, NVIDIA&apos;s remote proctoring and exam booking platform.
          </p>
          <div className="my-6 flex flex-col items-center">
            <Image
              src="/blog/nvidia-associate-certificate/register-for-exam.PNG"
              alt="NVIDIA Certification Exam landing page with the green Register for Exam button"
              width={1920}
              height={1024}
              className="rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full h-auto"
            />
            <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-3">
              Each Associate exam page has an Exam Preparation guide and the green &quot;Register
              for Exam&quot; CTA.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="relative">
          <div className="absolute -left-[35px] top-0 h-6 w-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">
            3
          </div>
          <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Apply Promo Code <code className="text-emerald-600 dark:text-emerald-400">{PROMO_CODE}</code> at Checkout
          </h4>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            On the Certiverse payment screen, enter <strong><code>{PROMO_CODE}</code></strong> in
            the <strong>PROMO CODE</strong> field and click <strong>Apply</strong>. You should
            immediately see the green confirmation:{' '}
            <em>&quot;Promo code applied successfully! No payment is required.&quot;</em> Double-check
            that <strong>PROMO CODE DISCOUNT</strong> is <strong>$125.00</strong> and{' '}
            <strong>AMOUNT DUE</strong> is <strong>$0.00</strong> before clicking{' '}
            <strong>Accept and Continue</strong>.
          </p>
          <div className="my-6 flex flex-col items-center">
            <Image
              src="/blog/nvidia-associate-certificate/input-promo-code.PNG"
              alt="Certiverse checkout page showing promo code SIGGASIA26NCA100 applied with $125 discount and $0.00 amount due"
              width={1920}
              height={1017}
              className="rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full h-auto"
            />
            <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-3">
              Verified checkout: $125.00 discounted to $0.00 with promo code{' '}
              <code>{PROMO_CODE}</code> &mdash; no credit card required.
            </p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="relative">
          <div className="absolute -left-[35px] top-0 h-6 w-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">
            4
          </div>
          <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Schedule Your Exam Slot &amp; Run the Compatibility Check
          </h4>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Pick a date and time in your local time zone (for Malaysia,{' '}
            <strong>Kuala Lumpur / UTC+08:00</strong>) within the 60-day window. Once confirmed,
            your Certiverse dashboard displays the scheduled exam, reservation code, reschedule
            controls, and a <strong>Launch System Compatibility Check</strong> button so you can test
            your webcam and microphone well ahead of exam day.
          </p>
          <div className="my-6 flex flex-col items-center">
            <Image
              src="/blog/nvidia-associate-certificate/booked.PNG"
              alt="Certiverse exam confirmation dashboard showing an NVIDIA Certified Associate exam scheduled for January 2, 2027 in Kuala Lumpur timezone"
              width={1920}
              height={1029}
              className="rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full h-auto"
            />
            <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-3">
              Exam booked for January 2027 (Kuala Lumpur UTC+08:00) &mdash; plenty of runway to
              prepare properly.
            </p>
          </div>
        </div>
      </div>

      {/* Which NVIDIA Certification Should You Choose? */}
      <h2 className="text-3xl font-extrabold mt-16 mb-4 text-slate-900 dark:text-white">
        🎯 Which NVIDIA Associate Certification Should You Choose?
      </h2>
      <p>
        If you are transitioning from traditional engineering (like <strong>RF Engineering</strong>)
        into a <strong>Forward Deployed Engineer (FDE)</strong> or{' '}
        <strong>AI / Data Engineer</strong> role &mdash; especially if you work with local LLMs,
        multi-agent systems, or Master&apos;s research &mdash; not every Associate exam carries the
        same leverage. Here is how I rank all five tracks:
      </p>

      <div className="space-y-5 my-10">
        {CERT_RANKINGS.map((cert) => (
          <div
            key={cert.code}
            className={`p-6 rounded-2xl transition-all ${
              cert.highlight
                ? 'bg-gradient-to-br from-emerald-50 via-white to-lime-50/50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-lime-950/20 border-2 border-emerald-400 dark:border-emerald-600 shadow-lg'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-emerald-300 dark:hover:border-emerald-700'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-black text-sm ${
                    cert.highlight
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  #{cert.rank}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white m-0">
                      {cert.name}
                    </h3>
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-slate-900 dark:bg-slate-800 text-emerald-400">
                      {cert.code}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 m-0 mt-1">
                    {cert.meta}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cert.highlight && (
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-600 text-white">
                    ⭐ {cert.badge}
                  </span>
                )}
                {!cert.highlight && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {cert.badge}
                  </span>
                )}
                <span
                  className={`text-sm font-black px-3 py-1 rounded-full ${
                    cert.highlight
                      ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {cert.score}
                </span>
              </div>
            </div>

            <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed m-0">
              {cert.summary}
            </p>
          </div>
        ))}
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 italic">
        Note: Ratings reflect my personal assessment of relevance to an AI/FDE career transition,
        not official NVIDIA rankings. Exam descriptions are based on NVIDIA&apos;s official
        certification catalogue.
      </p>

      {/* Deep Dive: Why NCA-AMAD */}
      <h2 className="text-3xl font-extrabold mt-16 mb-4 text-slate-900 dark:text-white">
        🚀 Why NCA-AMAD Is My #1 Recommendation
      </h2>
      <p>
        Out of the entire Associate lineup,{' '}
        <strong>AI Model and Application Development (NCA-AMAD)</strong> stands out because it is
        NVIDIA&apos;s newer, application-centric track &mdash; and its syllabus overlaps almost
        one-to-one with real production AI engineering today.
      </p>
      <p>
        The official examination explicitly tests modern agentic concepts like{' '}
        <strong>
          planner-executor architectures, agent memory, context engineering, human oversight, and
          multi-agent collaboration
        </strong>
        . Here is how directly the syllabus maps onto hands-on engineering work:
      </p>

      {/* Mapping Table */}
      <div className="my-8 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <table className="w-full text-left border-collapse m-0">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm uppercase tracking-wider">
              <th className="py-4 px-5 font-bold border-b border-slate-200 dark:border-slate-700">
                NCA-AMAD Exam Content
              </th>
              <th className="py-4 px-5 font-bold border-b border-slate-200 dark:border-slate-700">
                Real-World Experience Overlap
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 text-sm md:text-base">
            {AMAD_EXPERIENCE_MAP.map((row) => (
              <tr
                key={row.topic}
                className="hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-colors"
              >
                <td className="py-3.5 px-5 font-semibold text-slate-900 dark:text-white">
                  {row.topic}
                </td>
                <td className="py-3.5 px-5 text-slate-600 dark:text-slate-300">
                  {row.experience}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* NCA-AMAD Exam Format */}
      <h3 className="text-2xl font-extrabold mt-12 mb-4 text-slate-900 dark:text-white">
        📋 NCA-AMAD Exam Format at a Glance
      </h3>
      <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <table className="w-full text-left border-collapse m-0">
          <thead>
            <tr className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 text-sm uppercase tracking-wider">
              <th className="py-3.5 px-5 font-bold border-b border-emerald-200 dark:border-emerald-900">
                Item
              </th>
              <th className="py-3.5 px-5 font-bold border-b border-emerald-200 dark:border-emerald-900">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 text-sm md:text-base">
            {AMAD_EXAM_FORMAT.map((row) => (
              <tr key={row.item}>
                <td className="py-3.5 px-5 font-semibold text-slate-900 dark:text-white w-1/3">
                  {row.item}
                </td>
                <td className="py-3.5 px-5 text-slate-700 dark:text-slate-300">{row.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recommended Certification Roadmap */}
      <h2 className="text-3xl font-extrabold mt-16 mb-4 text-slate-900 dark:text-white">
        🗺️ Recommended 2026&ndash;2027 Certification Roadmap
      </h2>
      <p>
        Rather than grabbing random badges whenever a discount drops, I am sequencing certifications
        so each one reinforces the next &mdash; pairing nicely with my{' '}
        <Link
          href="/blog/transforming-into-fde-reading-list-roadmap"
          className="text-emerald-600 dark:text-emerald-400 underline font-semibold"
        >
          Forward Deployed Engineer (FDE) roadmap
        </Link>{' '}
        and{' '}
        <Link
          href="/blog/how-to-get-free-coursera-ai-certifications"
          className="text-emerald-600 dark:text-emerald-400 underline font-semibold"
        >
          free Coursera AI certifications guide
        </Link>
        :
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-400 dark:border-emerald-600 shadow-md flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="h-8 w-8 rounded-full bg-emerald-600 text-white text-sm font-black flex items-center justify-center">
              1
            </span>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
              Dec 2026 &ndash; Jan 2027
            </span>
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 mt-1">
            NVIDIA NCA-AMAD
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed m-0 flex-1">
            AI application development: agents, MCP, RAG, inference optimization, and evaluation.
            Covered <strong>100% free</strong> with this voucher.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="h-8 w-8 rounded-full bg-blue-600 text-white text-sm font-black flex items-center justify-center">
              2
            </span>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
              2027
            </span>
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 mt-1">
            Databricks Data Engineer Associate
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed m-0 flex-1">
            Solidifies production data engineering, lakehouse architecture, and scalable ETL
            pipelines &mdash; the data backbone every AI system relies on.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="h-8 w-8 rounded-full bg-purple-600 text-white text-sm font-black flex items-center justify-center">
              3
            </span>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
              Later in 2027
            </span>
          </div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 mt-1">
            NVIDIA NCP-AAI (Agentic AI)
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed m-0 flex-1">
            NVIDIA Certified Professional: Agentic AI for advanced enterprise agent systems.{' '}
            <em>Note: Professional-level exams are not covered by the Associate voucher.</em>
          </p>
        </div>
      </div>

      {/* Career Identity Philosophy Callout */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30 border border-emerald-200 dark:border-emerald-900/70 my-10 shadow-md">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-3 mt-0">
          Career Positioning Principle
        </p>
        <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-0 mb-3">
          Don&apos;t Collect Certificates Just to Decorate LinkedIn
        </h3>
        <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed mb-6">
          Badges only compound when they tell a single, coherent engineering story. Every exam you
          sit should reinforce the trajectory you are actively building:
        </p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold">
          <span className="px-3.5 py-2 rounded-xl bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
            RF Engineer
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-black">&rarr;</span>
          <span className="px-3.5 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-900 dark:text-emerald-200">
            Data &amp; AI Engineer
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-black">&rarr;</span>
          <span className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white shadow-sm">
            Forward Deployed Engineer
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-black">&rarr;</span>
          <span className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm">
            AI Solutions Architect
          </span>
        </div>
      </div>

      {/* Final CTA */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-600 to-green-700 text-white my-12 shadow-xl">
        <h3 className="text-2xl font-black mb-3 text-white mt-0">
          Redeem Today, Sit the Exam in January 2027 🟢
        </h3>
        <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-6">
          A <strong>USD 125</strong> NVIDIA-Certified Associate exam for{' '}
          <strong className="text-white">$0.00</strong> with a 60-day prep window does not come
          around often. Claim your slot before <strong>7 December 2026</strong>, verify the checkout
          shows <strong>$0.00</strong>, and kick off 2027 with a credential that actually matches
          what you build.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://www.nvidia.com/en-us/learn/certification/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-emerald-700 font-bold shadow-md hover:bg-emerald-50 transition-all text-sm md:text-base no-underline"
          >
            Register on NVIDIA Official Site &rarr;
          </a>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-emerald-800/80 hover:bg-emerald-800 text-white font-semibold transition-all text-sm md:text-base cursor-pointer border border-emerald-400/40"
          >
            {copied ? '✅ Code Copied: SIGGASIA26NCA100' : '📋 Copy Promo Code: SIGGASIA26NCA100'}
          </button>
        </div>
      </div>

      {/* Footer Navigation Back to Blog */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-sm">
        <Link
          href="/blog"
          className="text-blue-600 dark:text-blue-400 hover:underline font-semibold flex items-center gap-1"
        >
          &larr; Back to all articles
        </Link>
        <span className="text-slate-500">Published on 1 December 2026 • Hovah Yii</span>
      </div>
    </div>
  );
}

