import Image from 'next/image';
import type { ReactNode } from 'react';

const muskPost = 'https://x.com/elonmusk/status/2132360079894528453';
const mathReport = 'https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/';
const taskReport = 'https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/';
const energyReport = 'https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary';

function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 dark:text-indigo-400 underline underline-offset-4 hover:text-violet-500">{children}</a>;
}

function Heading({ number, children }: { number: string; children: ReactNode }) {
  return <h2 className="flex items-start gap-3 text-2xl md:text-3xl font-extrabold tracking-tight mb-6">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 text-base">{number}</span>
    <span>{children}</span>
  </h2>;
}

function Illustration({ file, alt, caption, width, height }: {
  file: string; alt: string; caption: string; width: number; height: number;
}) {
  return (
    <figure className="my-10">
      <Image src={`/blog/ai-tipping-point-2027/${file}`} alt={alt} width={width} height={height}
        unoptimized sizes="(max-width: 896px) calc(100vw - 32px), 864px"
        className="w-full h-auto rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800" />
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{caption}</figcaption>
    </figure>
  );
}

const milestones = [
  {
    title: 'Agents earn a place in the operating model',
    signal: 'An agent completes a defined business process repeatedly, with an owner, a budget, permissions, and an audit trail.',
    measure: 'End-to-end completion rate, human intervention rate, cost per accepted result, and the cost of fixing errors.',
    challenge: 'If people spend as much time supervising and repairing the output as doing the work themselves, the demo has not become a workforce.',
  },
  {
    title: 'Scientific loops close more often',
    signal: 'AI helps move a bounded research question from a proposed hypothesis to a test and an independently checked result.',
    measure: 'Time to a reproducible result and the share of proposed ideas that survive external verification.',
    challenge: 'More papers, more plausible hypotheses, or more generated code do not by themselves establish more discovery.',
  },
  {
    title: 'Compute meets the power grid',
    signal: 'New capacity becomes usable: powered facilities, deployed chips, working networks, and actual workloads.',
    measure: 'Energised capacity, utilisation, connection delays, and delivered inference cost at a stated quality level.',
    challenge: 'A spending announcement is a commitment to build. It is not yet working infrastructure or evidence of a return.',
  },
  {
    title: 'Governance becomes part of the product',
    signal: 'Evaluations, approval boundaries, incident handling, and rollback are exercised during normal operations.',
    measure: 'Detected failures, time to containment, coverage of critical workflows, and whether someone can reconstruct a consequential decision.',
    challenge: 'A policy document that never changes a deployment decision offers little evidence of operational control.',
  },
];

export default function AITippingPoint2027Content() {
  return (
    <article className="max-w-none text-slate-900 dark:text-slate-100 pb-20 text-base md:text-lg leading-relaxed [&_section>p]:my-6">
      <div className="mb-12 p-8 md:p-12 rounded-[2.5rem] border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/80 via-white to-violet-50 dark:from-indigo-950/30 dark:via-slate-900 dark:to-violet-950/20 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="inline-flex px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold tracking-widest uppercase mb-6">AI · Systems · The Year Ahead</span>
          <h2 className="text-3xl md:text-5xl font-black leading-[1.12] tracking-tight mb-6">The curve is rising.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">What would make it a tipping point?</span></h2>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-8">Five words from Elon Musk. Three layers of a conversation. Four things to watch in 2027 as AI moves from impressive answers toward consequential work.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            {['Capability', 'Infrastructure', 'Feedback loops', 'Accountability'].map(label => <div key={label} className="rounded-xl p-3 bg-white/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 font-semibold text-indigo-700 dark:text-indigo-300">{label}</div>)}
          </div>
        </div>
        <div className="absolute -top-28 -right-28 w-80 h-80 bg-violet-500/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <section>
        <p>On December 14, 2026, Elon Musk posted five words on X: <strong>“We are in the Singularity.”</strong> It is a striking declaration. The more interesting story, to me, is the conversation nested inside it.</p>
        <p>Musk quoted Peter Diamandis, who argued that the public had not grasped the scale of work happening behind the scenes. Diamandis, in turn, quoted Marc Porter Magee, who shared a chart about AI’s progress in mathematics and wondered what the following year would bring.</p>
        <p>Three people, three perspectives: a declaration, a sense of scale, and a curve. Put them together and they give us a useful way to think about a possible tipping point. They also leave a question unanswered: <strong>what evidence would distinguish a lasting change in how we produce intelligence from another season of extraordinary excitement?</strong></p>
      </section>

      <figure className="my-10">
        <a href={muskPost} target="_blank" rel="noopener noreferrer" aria-label="Read Elon Musk’s original post on X">
          <Image src="/blog/ai-tipping-point-2027/musk-singularity-x.jpg" alt="Screenshot of Elon Musk’s December 14, 2026 X post saying We are in the Singularity, quoting Peter Diamandis and Marc Porter Magee" unoptimized width={590} height={386} sizes="(max-width: 896px) calc(100vw - 32px), 864px" priority className="w-full h-auto rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800" />
        </a>
        <figcaption className="mt-3 text-sm text-slate-500 dark:text-slate-400">Captured directly from <Source href={muskPost}>the original X post</Source> on December 25, 2026. The visible snapshot showed approximately 5.3 million views, 37,000 likes, and 4,100 bookmarks. These are changing engagement counts, not a measure of technical capability.</figcaption>
      </figure>

      <section className="my-14">
        <Heading number="01">The Curve: From Plausible Answers to Checkable Results</Heading>
        <Illustration file="The acceleration curve.jpg" alt="A glowing blue curve rising increasingly steeply against a dark grid" caption="The acceleration curve: an illustration of compounding progress, rather than measured benchmark data." width={980} height={653} />
        <p>Mathematics matters because an attractive explanation can still be wrong. A proposed proof has to survive scrutiny. In a formal system, a proof checker can verify that each inference follows the rules; in natural-language mathematics, expert judgment remains essential. We should keep that distinction when discussing a model’s results.</p>
        <p>There is a concrete milestone behind the excitement. Google DeepMind reported that an advanced version of Gemini Deep Think reached gold-medal standard at the 2025 International Mathematical Olympiad, solving five of the six problems and scoring 35 out of 42 points. This was a specific system evaluated on a specific competition, rather than a result that can be assumed for every chatbot. <Source href={mathReport}>DeepMind’s account describes the setup and grading.</Source></p>
        <p>The significance extends beyond the score. When a task has a dependable way to check success, developers can compare approaches and identify failures more clearly. That can make improvement more systematic. It also shifts part of the debate from whether an answer sounds intelligent to whether it meets a stated standard.</p>
        <p>But an upward line needs its axes. Which benchmark? Which version of the model? How many attempts? How much inference time? Was the result independently assessed? Without those details, a chart can make different experiments look like a single smooth story.</p>
        <p>My reading is that verifiable tasks give AI progress a particularly strong foothold. They do not establish that the same reliability has already arrived in open-ended research, business judgment, or the physical world.</p>
      </section>

      <section className="my-14">
        <Heading number="02">The Backend: The Work Beneath the Interface</Heading>
        <Illustration file="the hidden infrastructure.png" alt="An iceberg revealing server racks, cooling pipes, and power infrastructure beneath the surface" caption="Behind the interface: models depend on data, computing, cooling, and power that users rarely see." width={1672} height={941} />
        <p>The public encounters AI as a box where words go in and answers come out. Organisations have to solve a much larger problem: connect the system to useful information, define what it can do, measure whether it succeeds, and handle the occasions when it fails.</p>
        <p>That work includes data pipelines, retrieval, tool access, permissions, evaluation, monitoring, and the redesign of business processes. A model that drafts a response is one component. A service that reliably completes the right task for the right customer is an operating system of people, software, and controls.</p>
        <p>Costs need the same treatment. A lower price per token is useful, but the business cares about the cost of an accepted outcome. Retries, tool calls, human review, and repairs can change the calculation. A cheap answer can become expensive if someone must spend an hour checking it.</p>
        <p>There is also a literal backend: chips, networks, cooling, and power. In its 2026 <em>Key Questions on Energy and AI</em> report, the International Energy Agency projects global data-centre electricity use rising from 485 TWh in 2025 to around 950 TWh in 2030. Those figures cover data centres overall; they are not a measurement of AI alone. <Source href={energyReport}>The IEA also discusses the uncertainty and infrastructure constraints.</Source></p>
        <p>This is the submerged part of the iceberg. A new interface can appear overnight. Building the dependable systems and physical capacity behind it takes longer, and that work will shape which promises become everyday services.</p>
      </section>

      <section className="my-14">
        <Heading number="03">The Declaration: Expectations Can Move Resources</Heading>
        <p>A widely shared statement can change what people consider worth attempting. Founders start companies, engineers choose projects, customers reconsider procurement, and governments reassess priorities. Expectations matter because they influence where money and attention go.</p>
        <p>Still, millions of views demonstrate reach. They do not settle whether a technological singularity has begun. The term itself carries several meanings: transformative economic change, systems improving the tools used to build future systems, or a future whose course becomes difficult to predict. Those claims demand different evidence.</p>
        <p>I find Musk’s sentence useful as a provocation. It asks us to notice the pace of change. I would be more cautious about treating it as a technical diagnosis. We can take the underlying progress seriously while remaining precise about what has been demonstrated.</p>
      </section>

      <section className="my-14">
        <Heading number="04">A Tipping Point Is a Change in the System</Heading>
        <Illustration file="The feedback loop.jpg" alt="A diagram linking Generate, Verify, and Refine in a repeating feedback loop" caption="Generate, verify, refine: feedback becomes useful when results are checked. The score shown is illustrative." width={1536} height={1024} />
        <p>In this essay, I use “tipping point” to mean a change in how work is organised and improved. The claim is stronger than “the next model will be better.” It suggests that better tools alter the process that produces the tools themselves.</p>
        <div className="grid gap-4 my-8 md:grid-cols-3">
          {[
            ['Nonlinear effects', 'A modest improvement in reliability may make an entire workflow practical. Below that threshold, constant intervention can erase the benefit.'],
            ['Lasting investment', 'Once teams rebuild processes and infrastructure, the effects can persist. Persistence is possible; literal irreversibility is too strong a claim.'],
            ['Feedback loops', 'AI may help with coding, testing, and research tooling. The important question is how much verified improvement returns to the next development cycle.'],
          ].map(([title, text]) => <div key={title} className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60"><h3 className="text-lg font-bold mb-3">{title}</h3><p className="text-base">{text}</p></div>)}
        </div>
        <p>Feedback is not automatic. Faster code generation may simply move the bottleneck to testing, experiments, data, hardware, or deciding what to build. Scientific work can still depend on physical experiments and independent replication. We should look for a shorter, trustworthy development cycle, rather than assume unlimited acceleration.</p>
        <div className="overflow-x-auto my-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="text-left p-4 text-slate-500 dark:text-slate-400">A simplified comparison of overlapping technology waves</caption>
            <thead className="bg-slate-100 dark:bg-slate-800"><tr>{['Wave', 'Central change', 'Key constraints', 'Human work'].map(cell => <th key={cell} scope="col" className="p-4">{cell}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr><th scope="row" className="p-4">PC and internet</th><td className="p-4">Creating and distributing information</td><td className="p-4">Access, bandwidth, software</td><td className="p-4">Producing, finding, and using information</td></tr>
              <tr><th scope="row" className="p-4">Mobile</th><td className="p-4">Making connected services continuously available</td><td className="p-4">Devices, experience, distribution</td><td className="p-4">Acting through always-present applications</td></tr>
              <tr><th scope="row" className="p-4">AI</th><td className="p-4">Producing and delegating more cognitive work</td><td className="p-4">Reliability, data, compute, energy, integration</td><td className="p-4">Defining goals, checking results, accepting responsibility</td></tr>
            </tbody>
          </table>
        </div>
        <p>The distinction is useful, even though all three waves overlap. AI can change the economics of producing analysis, software, and other cognitive outputs. How broadly that happens will depend on quality, adoption, institutions, and the cost of mistakes.</p>
      </section>

      <section className="my-14">
        <Heading number="05">2027: Four Observable Milestones</Heading>
        <p>I would rather follow a few observable changes than attach certainty to a date. These are my tests for the year ahead, not a prediction that all four will be achieved.</p>
        <p>METR’s research offers one useful example of measurement: the length of software tasks agents can complete, expressed in terms of the time a human professional would need. Its March 2025 report described a historical increase in task horizons at a stated success rate. That does not mean an agent can be trusted with every job lasting the same number of hours. The task distribution and reliability target matter. <Source href={taskReport}>METR explains its methodology and limitations.</Source></p>
        <div className="space-y-5 my-8">
          {milestones.map((item, index) => <div key={item.title} className="p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
            <h3 className="text-xl font-bold mb-4"><span className="text-indigo-600 dark:text-indigo-400 mr-2">0{index + 1}</span>{item.title}</h3>
            <p className="mb-3"><strong>Look for:</strong> {item.signal}</p>
            <p className="mb-3"><strong>Measure:</strong> {item.measure}</p>
            <p className="text-base text-slate-600 dark:text-slate-400"><strong>Reality check:</strong> {item.challenge}</p>
          </div>)}
        </div>
        <p>These tests also make room for disappointment. Capability could improve while adoption remains slow. Infrastructure spending could outrun demand. A workflow could become faster while creating new kinds of failure. Evidence against the optimistic story deserves a place alongside evidence for it.</p>
      </section>

      <section className="my-14">
        <Heading number="06">Where Do People Stand?</Heading>
        <Illustration file="Human accountability.jpg" alt="A person in a hard hat overseeing a power substation and data centre at sunset" caption="Human accountability: someone must oversee the systems, decide what to trust, and take responsibility for the outcome." width={1200} height={675} />
        <p>If producing an answer becomes easier, choosing a worthwhile question becomes more consequential. So does recognising an answer that is incomplete, inappropriate, or wrong.</p>
        <p>The practical human responsibilities are familiar: understand the problem, decide what matters, and stand behind the result. AI makes those responsibilities more visible because it can generate so much material between an instruction and an outcome.</p>
        <p>For a team, that means deciding which tasks to delegate, what evidence counts as success, and when a person must take over. It means someone owns the consequences even when a model supplied the words or took the intermediate steps.</p>
        <p>For an individual, it means learning the domain as well as the interface. Prompting can help me obtain an answer. Domain knowledge helps me notice the missing assumption. Judgment helps me decide whether the answer should be acted on at all.</p>
        <p>My expectation for 2027 is that this combination will matter more: knowing what to ask AI to do, building a way to verify the result, and accepting responsibility for using it. Access to a powerful model is a starting point. Turning that access into dependable work is the harder achievement.</p>
      </section>

      <section className="my-14 p-6 md:p-8 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/20">
        <h2 className="text-2xl font-bold mb-5">We Are Already on the Curve</h2>
        <p className="mb-5">Return to those five words. I hear an invitation to pay attention, but I want to judge the year ahead by what works: results that survive verification, agents that complete useful work, infrastructure that comes online, and controls that hold when something goes wrong.</p>
        <p className="mb-5">A rising curve can carry real progress and exaggerated expectations at the same time. Our task is to tell them apart, and to build on the part that survives contact with reality.</p>
        <p className="font-semibold">We are not simply watching 2027 approach. Through what we build, delegate, measure, and choose to trust, we are helping determine its shape.</p>
      </section>

      <section className="border-t border-slate-200 dark:border-slate-800 pt-8 text-sm">
        <h2 className="text-xl font-bold mb-4">Sources and Further Reading</h2>
        <p>This is an original commentary. The 2027 milestones are the author’s proposed tests; the linked research provides context rather than proof that a singularity has arrived.</p>
        <ol className="list-decimal pl-6 space-y-3 mt-5">
          <li><Source href={muskPost}>Elon Musk on X, December 14, 2026</Source> — the original post and its nested quotation of Peter Diamandis and Marc Porter Magee.</li>
          <li><Source href="https://x.com/marcportermagee/status/2131834241738756289">Marc Porter Magee’s mathematics post</Source> — the chart referenced in the quotation chain.</li>
          <li><Source href={mathReport}>Google DeepMind: Gemini Deep Think at the 2025 IMO</Source> — a documented mathematical-reasoning milestone.</li>
          <li><Source href={taskReport}>METR: Measuring AI Ability to Complete Long Software Tasks</Source> — task horizons and the importance of a specified success rate.</li>
          <li><Source href={energyReport}>IEA: Key Questions on Energy and AI</Source> — the 2026 outlook for data-centre power demand and infrastructure.</li>
        </ol>
      </section>
    </article>
  );
}
