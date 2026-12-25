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
    title: 'Agents do everyday work',
    signal: 'An agent handles a real task repeatedly, with clear limits and someone responsible for its work.',
    measure: 'How often it finishes correctly, how often people step in, and what a finished task really costs.',
    challenge: 'Does supervising the agent take as much time as doing the job yourself?',
  },
  {
    title: 'Research produces more checked results',
    signal: 'AI helps researchers take an idea through an experiment to a result that others can check.',
    measure: 'How long it takes to reach a result that other researchers can reproduce.',
    challenge: 'Are we finding more useful answers, or simply generating more ideas?',
  },
  {
    title: 'New infrastructure starts doing useful work',
    signal: 'Data centres get power, chips get installed, and real workloads start running.',
    measure: 'What is running, how much it is used, and what it costs to deliver a useful answer.',
    challenge: 'How much of the announced investment has become something people can use?',
  },
  {
    title: 'Safety works outside the policy document',
    signal: 'Teams test failures, set approval limits, and practise stopping or undoing a bad action.',
    measure: 'How quickly problems are caught and whether someone can explain an important decision.',
    challenge: 'Do the rules change what the system is allowed to do?',
  },
];

export default function AITippingPoint2027Content() {
  return (
    <article className="max-w-none text-slate-900 dark:text-slate-100 pb-20 text-base md:text-lg leading-relaxed [&_section>p]:my-6">
      <div className="mb-12 p-8 md:p-12 rounded-[2.5rem] border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/80 via-white to-violet-50 dark:from-indigo-950/30 dark:via-slate-900 dark:to-violet-950/20 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="inline-flex px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold tracking-widest uppercase mb-6">AI · Systems · The Year Ahead</span>
          <h2 className="text-3xl md:text-5xl font-black leading-[1.12] tracking-tight mb-6">Beyond the singularity hype.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">What changes when AI gets work done?</span></h2>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-8">What would happen if AI changed how we work, discover, and build? Here are four things I’m watching as we approach 2027.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            {['Capability', 'Infrastructure', 'Feedback loops', 'Accountability'].map(label => <div key={label} className="rounded-xl p-3 bg-white/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 font-semibold text-indigo-700 dark:text-indigo-300">{label}</div>)}
          </div>
        </div>
        <div className="absolute -top-28 -right-28 w-80 h-80 bg-violet-500/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <section>
        <p>On December 14, 2026, Elon Musk made a bold declaration: <strong>“We are in the Singularity.”</strong></p>
        <p>Five words. Millions of views. But is it really happening?</p>
        <p>As we approach 2027, I keep coming back to a more practical question: <strong>what happens when AI becomes something we can depend on to get work done?</strong> That is where I would look for a tipping point.</p>
        <p>The conversation behind Musk’s post helps explain the excitement. He quoted Peter Diamandis on the scale of work happening behind the scenes; Diamandis had quoted Marc Porter Magee sharing a chart of AI’s progress in mathematics.</p>
        <p>What interests me is the distance between a convincing answer and a dependable result. If I have to check and repair everything an agent does, I have gained a capable assistant, but I am still carrying much of the work.</p>
      </section>

      <figure className="my-10">
        <a href={muskPost} target="_blank" rel="noopener noreferrer" aria-label="Read Elon Musk’s original post on X">
          <Image src="/blog/ai-tipping-point-2027/musk-singularity-x.jpg" alt="Screenshot of Elon Musk’s December 14, 2026 X post saying We are in the Singularity, quoting Peter Diamandis and Marc Porter Magee" unoptimized width={590} height={386} sizes="(max-width: 896px) calc(100vw - 32px), 864px" priority className="w-full h-auto rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800" />
        </a>
        <figcaption className="mt-3 text-sm text-slate-500 dark:text-slate-400">Captured directly from <Source href={muskPost}>the original X post</Source> on December 25, 2026. The visible snapshot showed approximately 5.3 million views, 37,000 likes, and 4,100 bookmarks. These are changing engagement counts, not a measure of technical capability.</figcaption>
      </figure>

      <section className="my-14">
        <Heading number="01">When AI Has to Show Its Work</Heading>
        <Illustration file="The acceleration curve.jpg" alt="A glowing blue curve rising increasingly steeply against a dark grid" caption="The acceleration curve: an illustration of compounding progress, rather than measured benchmark data." width={980} height={653} />
        <p>We have all seen an AI answer that sounds confident and turns out to be wrong. Mathematics makes that problem hard to hide: a proof has to stand up to checking.</p>
        <p>Google DeepMind reported that an advanced Gemini Deep Think system solved five of six problems at the 2025 International Mathematical Olympiad, scoring 35 out of 42 points and reaching gold-medal standard. <Source href={mathReport}>The report explains the setup and official grading.</Source></p>
        <p>That is a meaningful result from a particular system on a particular test. It does not mean every chatbot can perform at that level, or that mathematical success automatically carries over to business decisions.</p>
        <p>Still, I find this direction encouraging. When we can check whether an answer is right, we have a clearer way to improve the system producing it.</p>
        <p>The details matter. A natural-language proof still needs expert scrutiny; a formal proof checker verifies steps within a defined system. Before trusting an impressive curve, I want to know what was tested, how many attempts were allowed, and who checked the result.</p>
      </section>

      <section className="my-14">
        <Heading number="02">What You Don’t See Behind AI</Heading>
        <Illustration file="the hidden infrastructure.png" alt="An iceberg revealing server racks, cooling pipes, and power infrastructure beneath the surface" caption="Behind the interface: models depend on data, computing, cooling, and power that users rarely see." width={1672} height={941} />
        <p>Imagine asking an agent to resolve a customer’s billing problem. Writing a polite reply is only one step: it must find the right account, understand the issue, and know which changes it is allowed to make.</p>
        <p>Then someone has to decide what happens if it changes the wrong thing. That is the machinery behind the chat window: connected data, permissions, checks, and a way to recover from mistakes.</p>
        <p>This is why I care about the cost of getting a task finished. A cheap answer can become expensive if someone spends an hour checking and repairing it.</p>
        <p>There is physical machinery too. The International Energy Agency’s 2026 outlook projects data-centre electricity use rising from 485 TWh in 2025 to about 950 TWh in 2030. That covers data centres overall, including workloads beyond AI. <Source href={energyReport}>The IEA discusses the forecast and its constraints.</Source></p>
        <p>A new app can reach us almost overnight. The power, cooling, servers, and dependable processes behind it take longer to build.</p>
      </section>

      <section className="my-14">
        <Heading number="03">Are We Really in the Singularity?</Heading>
        <p>A statement like Musk’s can change what people think is worth trying. Engineers choose projects, founders start companies, and customers reconsider how they work.</p>
        <p>But a popular post cannot tell us whether a singularity has begun. People use the word to mean different things, from major economic change to AI helping build increasingly capable AI.</p>
        <p>I take the progress seriously, while keeping the label open to question. I would learn more from seeing an agent finish a useful task reliably than from another round of arguments about whether we have crossed an invisible line.</p>
      </section>

      <section className="my-14">
        <Heading number="04">What Would a Real Tipping Point Look Like?</Heading>
        <Illustration file="The feedback loop.jpg" alt="A diagram linking Generate, Verify, and Refine in a repeating feedback loop" caption="Generate, verify, refine: feedback becomes useful when results are checked. The score shown is illustrative." width={1536} height={1024} />
        <p>Imagine an agent that gets a task right 80% of the time. Depending on the consequences, checking and fixing the other 20% could swallow the time it saves. If it becomes dependable enough for that task, the team may finally be able to organise its work around it.</p>
        <div className="grid gap-4 my-8 md:grid-cols-3">
          {[
            ['A small gain changes the job', 'A little more reliability can make a whole task worth delegating. The threshold depends on the cost of an error.'],
            ['Teams change how they work', 'People rebuild processes around a useful tool. Those changes can last, even as the tools themselves evolve.'],
            ['Better tools help build better tools', 'AI can help write and test software used in further development. The gains matter when the improvements survive checking.'],
          ].map(([title, text]) => <div key={title} className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60"><h3 className="text-lg font-bold mb-3">{title}</h3><p className="text-base">{text}</p></div>)}
        </div>
        <p>The loop still has limits. Generating code faster helps less if testing takes weeks; proposing more experiments helps less if the laboratory cannot run them. I want to see the whole process improve.</p>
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
        <p>These waves overlap. What makes AI interesting to me is how much of the work itself we may be able to delegate, provided the results are good enough to use.</p>
      </section>

      <section className="my-14">
        <Heading number="05">Four Things I’m Watching in 2027</Heading>
        <p>Here is what would make me believe the shift is becoming real. These are things to watch, rather than promises about what 2027 will deliver.</p>
        <p>METR offers a useful starting point: measure the software tasks an agent can finish by how long they would take a human. Its March 2025 research found improving performance, but success still depends on the task and required reliability. <Source href={taskReport}>METR explains its methodology and limitations.</Source></p>
        <div className="space-y-5 my-8">
          {milestones.map((item, index) => <div key={item.title} className="p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
            <h3 className="text-xl font-bold mb-4"><span className="text-indigo-600 dark:text-indigo-400 mr-2">0{index + 1}</span>{item.title}</h3>
            <p className="mb-3"><strong>Look for:</strong> {item.signal}</p>
            <p className="mb-3"><strong>Measure:</strong> {item.measure}</p>
            <p className="text-base text-slate-600 dark:text-slate-400"><strong>Reality check:</strong> {item.challenge}</p>
          </div>)}
        </div>
        <p>I will also be watching for disappointment: tools that need too much supervision, spending that outruns demand, or faster processes that produce more mistakes. Those results belong in the picture too.</p>
      </section>

      <section className="my-14">
        <Heading number="06">Where Do We Fit In?</Heading>
        <Illustration file="Human accountability.jpg" alt="A person in a hard hat overseeing a power substation and data centre at sunset" caption="Human accountability: someone must oversee the systems, decide what to trust, and take responsibility for the outcome." width={1200} height={675} />
        <p>When answers become easier to produce, I think the harder questions become more human: what is worth doing, what counts as good work, and who is responsible when it goes wrong?</p>
        <p>For a team, that could mean deciding which customer requests an agent may handle alone and which need approval. It also means someone owns the outcome, even if AI performed most of the steps.</p>
        <p>For me, learning to use AI goes hand in hand with learning enough about a subject to challenge its answers. A better prompt helps, but so does noticing an assumption that should never have been there.</p>
        <p>That is the combination I expect to matter in 2027: choosing useful work for AI, checking the result, and being willing to stand behind the decision to use it.</p>
      </section>

      <section className="my-14 p-6 md:p-8 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/20">
        <h2 className="text-2xl font-bold mb-5">We Are Already on the Curve</h2>
        <p className="mb-5">Musk’s five words are a reason to pay attention. For me, the next step is to look at what people can actually depend on: useful agents, checked results, working infrastructure, and clear responsibility.</p>
        <p className="mb-5">I can be excited about the possibilities and still ask whether the system works when someone needs it. That is the test I want to keep bringing to the conversation.</p>
        <p className="font-semibold">What will you trust AI to do in 2027—and how will you know it has done the job well?</p>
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
