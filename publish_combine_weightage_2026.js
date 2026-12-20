const { createPost } = require('./blogger_tool.js');

const postTitle = 'MPSC Combine Subject Wise Weightage 2026: Prelims & Mains Marks Distribution, PYQ Trend & Strategy';

const postLabels = [
  'Group B Non-Gazetted',
  'Group C Combine',
  'MPSC Prelims',
  'MPSC Mains',
  'Exam Analysis',
  'Syllabus'
];

const faqItems = [
  {
    question: 'Does MPSC officially declare fixed subject-wise marks for the Combine Prelims exam?',
    answer: 'No. MPSC announces the combined total of 100 questions for 100 marks (1 hour) across 7 subjects in the syllabus without a rigid official quota per subject. However, 2023–2025 PYQ analysis shows each subject consistently falls in the 8–15 question band.'
  },
  {
    question: 'Which subjects carry the highest weightage in MPSC Combine Prelims 2026?',
    answer: 'General Science (13–15 questions), Maths & Mental Ability (13–15 questions), Current Affairs (12–15 questions), and Economy (11–15 questions) together contribute roughly 55% to 60% of the 100-mark Prelims paper.'
  },
  {
    question: 'What is the subject-wise weightage for MPSC Combine Mains Paper 1 and Paper 2?',
    answer: 'MPSC Group B and Group C Combined Mains has two 200-mark papers (400 marks total, 2 marks per question). Paper 1 (100 Qs / 200 Marks) covers Marathi (50 Qs = 100 Marks), English (30 Qs = 60 Marks), and General Knowledge (20 Qs = 40 Marks). Paper 2 (100 Qs / 200 Marks) tests General Studies, Intelligence Test, and relevant administrative acts.'
  },
  {
    question: 'What is the negative marking rule in MPSC Combine Prelims and Mains 2026?',
    answer: 'Both stages apply 1/4th (25%) negative marking for every wrong answer. In Prelims (1 mark per question), 0.25 marks are deducted per wrong answer; in Mains (2 marks per question), 0.50 marks are deducted per wrong answer.'
  },
  {
    question: 'How much Maharashtra-specific content appears in MPSC Combine Prelims?',
    answer: 'Maharashtra-centric questions dominate History (social reformers and freedom struggle in Maharashtra), Geography (rivers, districts, climate, crops, and minerals of Maharashtra), Economy (Maharashtra Economic Survey and state schemes), and local governance under Polity.'
  }
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': faqItems.map((item) => ({
    '@type': 'Question',
    'name': item.question,
    'acceptedAnswer': {
      '@type': 'Answer',
      'text': item.answer
    }
  }))
};

const postContent = `
<p>Scoring high in the <strong>Maharashtra Public Service Commission (MPSC) Combined Group B &amp; Group C Examination 2026</strong> requires more than reading every textbook cover to cover—it demands knowing exactly where the marks come from. Studying the <strong>MPSC Combine subject wise weightage 2026</strong> helps you allocate study hours and exam-hall minutes to the highest-return sections first.</p>

<div class="callout callout-info">
  <div>
    <strong>Quick Overview — MPSC Combine Weightage 2026 (Prelims &amp; Mains):</strong><br/>
    <ul>
      <li><strong>Combined Prelims (100 Qs / 100 Marks / 60 Min):</strong> <em>General Science (13–15)</em>, <em>Maths &amp; Reasoning (13–15)</em>, <em>Current Affairs (12–15)</em>, and <em>Economy (11–15)</em> contribute ~55–60% of the paper, followed by <em>Polity (10–15)</em>, <em>History (8–12)</em>, and <em>Geography (8–12)</em>.</li>
      <li><strong>Combined Mains (200 Qs / 400 Marks):</strong> Paper 1 has <em>Marathi (50 Qs / 100 Marks)</em>, <em>English (30 Qs / 60 Marks)</em>, and <em>General Knowledge (20 Qs / 40 Marks)</em>; Paper 2 covers <em>General Studies, Intelligence Test &amp; Acts (100 Qs / 200 Marks)</em>.</li>
    </ul>
  </div>
</div>

<h2>1. MPSC Combine Exam Structure 2026 (Group B &amp; Group C)</h2>
<p>The MPSC Non-Gazetted Combined examination serves as a single gateway for both <strong>Group B</strong> posts (<em>ASO, STI, PSI, Sub-Registrar</em>) and <strong>Group C</strong> posts (<em>Clerk-Typist, Tax Assistant, Excise Sub-Inspector, Industry Inspector, Technical Assistant</em>). Before diving into subject weightage, lock in the core scoring rules:</p>

<div class="table-responsive-wrapper">
  <table>
    <thead>
      <tr>
        <th>Exam Stage</th>
        <th>Papers</th>
        <th>Questions &amp; Marks</th>
        <th>Duration</th>
        <th>Negative Marking (1/4th)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Preliminary Exam</strong><br/>(Qualifying Screening)</td>
        <td>1 Common Paper (GS + Aptitude)</td>
        <td>100 Questions • <strong>100 Marks</strong><br/>(1 mark per question)</td>
        <td>60 Minutes</td>
        <td><strong>-0.25 marks</strong> per wrong answer</td>
      </tr>
      <tr>
        <td><strong>Mains — Paper 1</strong><br/>(Language &amp; GK)</td>
        <td>Marathi, English &amp; General Knowledge</td>
        <td>100 Questions • <strong>200 Marks</strong><br/>(2 marks per question)</td>
        <td>60 Minutes</td>
        <td><strong>-0.50 marks</strong> per wrong answer</td>
      </tr>
      <tr>
        <td><strong>Mains — Paper 2</strong><br/>(GS &amp; Intelligence)</td>
        <td>General Ability, Intelligence &amp; Post Topics</td>
        <td>100 Questions • <strong>200 Marks</strong><br/>(2 marks per question)</td>
        <td>60 Minutes</td>
        <td><strong>-0.50 marks</strong> per wrong answer</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>2. MPSC Combine Prelims Subject Wise Weightage 2026 (100 Marks)</h2>
<p>While MPSC does not publish a rigid per-subject quota in its notification, multi-year analysis across recent 2023–2025 Combined Group B &amp; Group C Prelims papers shows a remarkably stable 7-subject distribution clustered around <strong>12–15 question</strong> and <strong>8–12 question</strong> blocks:</p>

<div class="table-responsive-wrapper">
  <table>
    <thead>
      <tr>
        <th>Sr. No.</th>
        <th>Subject (विषय)</th>
        <th>Expected Questions (Out of 100)</th>
        <th>Approx. % Share</th>
        <th>High-Yield Focus Areas</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1</strong></td>
        <td><strong>General Science</strong><br/>(सामान्य विज्ञान)</td>
        <td><strong>13 – 15</strong></td>
        <td>~14% – 15%</td>
        <td>Biology (Human Diseases, Nutrition, Botany, Zoology), Everyday Physics &amp; Chemistry, Hygiene (State Board Class 6–10 base)</td>
      </tr>
      <tr>
        <td><strong>2</strong></td>
        <td><strong>Maths &amp; Mental Ability</strong><br/>(अंकगणित व बुद्धिमत्ता)</td>
        <td><strong>13 – 15</strong></td>
        <td>~14% – 15%</td>
        <td>Percentages, Ratio &amp; Proportion, Profit-Loss, Time-Work-Speed, Series, Coding-Decoding, Blood Relations, Data Interpretation</td>
      </tr>
      <tr>
        <td><strong>3</strong></td>
        <td><strong>Current Affairs</strong><br/>(चालू घडामोडी)</td>
        <td><strong>12 – 15</strong></td>
        <td>~12% – 15%</td>
        <td>Last 12 months of Maharashtra &amp; India updates, Govt Schemes, Awards, Sports, Appointments, Indexes, Defence &amp; Space</td>
      </tr>
      <tr>
        <td><strong>4</strong></td>
        <td><strong>Economy &amp; Planning</strong><br/>(भारतीय व महाराष्ट्राची अर्थव्यवस्था)</td>
        <td><strong>11 – 15</strong></td>
        <td>~12% – 15%</td>
        <td>Five-Year Plans &amp; NITI Aayog, Inflation, RBI &amp; Banking, Poverty &amp; Unemployment, Union/Maharashtra Budgets &amp; Economic Survey</td>
      </tr>
      <tr>
        <td><strong>5</strong></td>
        <td><strong>Indian Polity</strong><br/>(भारतीय राज्यघटना व पंचायत राज)</td>
        <td><strong>10 – 15</strong></td>
        <td>~10% – 15%</td>
        <td>Preamble, Fundamental Rights, DPSP, Parliament &amp; State Legislature, Judiciary, Constitutional Bodies, 73rd &amp; 74th Amendments (Panchayat Raj)</td>
      </tr>
      <tr>
        <td><strong>6</strong></td>
        <td><strong>History</strong><br/>(आधुनिक भारत व महाराष्ट्राचा इतिहास)</td>
        <td><strong>8 – 12</strong></td>
        <td>~10%</td>
        <td>Maharashtra Social Reformers (Phule, Shahu, Ambedkar, Agarkar, Karve), 1857 Revolt, INC Sessions, Revolutionary &amp; Gandhian Movements</td>
      </tr>
      <tr>
        <td><strong>7</strong></td>
        <td><strong>Geography</strong><br/>(भारत व महाराष्ट्राचा भूगोल)</td>
        <td><strong>8 – 12</strong></td>
        <td>~10%</td>
        <td>Maharashtra Physiography, River Basins, Climate, Soils, Agriculture, Minerals, National Parks &amp; Census Demographics</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>A. The "55–60% Core Pillars" vs. Traditional Subjects</h3>
<ul>
  <li><strong>Four Primary Scoring Engines (~55–60 Marks):</strong> <em>General Science, Maths &amp; Reasoning, Current Affairs,</em> and <em>Economy</em> consistently account for more than half the paper. Candidates who build accuracy in these four areas rarely struggle to clear Prelims.</li>
  <li><strong>Three Conceptual Anchors (~30–40 Marks):</strong> <em>Polity, History,</em> and <em>Geography</em> provide predictable, revision-friendly marks—especially when anchored around Maharashtra-specific facts and constitutional articles.</li>
</ul>

<h2>3. PYQ Trend Analysis (2023–2026): What Has Changed?</h2>
<p>Reviewing recent Combined Prelims papers reveals three critical shifts every 2026 aspirant should factor into their strategy:</p>
<ol>
  <li><strong>Rise of Multi-Statement Questions:</strong> Instead of direct one-liner factual MCQs, Geography, History, Science, and Polity increasingly use 2-to-4 statement verification prompts (e.g., <em>"Which of the statements A, B, C are correct?"</em>). That increases reading load inside the strict <strong>60-minute (36 seconds/question)</strong> window.</li>
  <li><strong>Maharashtra-First Integration:</strong> In History and Geography, pure India-level questions are routinely outnumbered or paired with Maharashtra-specific details (district borders, local tributaries, regional reformers, and Maharashtra Economic Survey statistics).</li>
  <li><strong>Conceptual &amp; Applied Science:</strong> Memorizing definitions alone is no longer enough in Science—questions test everyday physical/chemical applications, plant/animal classification traits, and human physiology.</li>
</ol>

<div class="callout callout-warning">
  <div>
    <strong>Time-Management Trap to Avoid:</strong><br/>
    With 15 calculation-heavy Maths &amp; Reasoning questions plus lengthy statement-based GS questions, spending 20+ minutes blindly on 3–4 tricky puzzles leaves high-accuracy Polity or Current Affairs questions unattempted. Cap single-question time in Maths/Reasoning at <strong>60–75 seconds</strong> and mark tougher ones for a second pass.
  </div>
</div>

<h2>4. MPSC Combine Mains Subject Wise Weightage 2026 (400 Marks)</h2>
<p>Prelims is only a screening filter—your final rank and post allocation (ASO, STI, PSI, Tax Assistant, Clerk-Typist, etc.) depend on the <strong>400-mark Combined Mains Examination</strong> (plus physical/interview where applicable, such as PSI, or typing skill tests for Clerk/Tax Assistant).</p>

<h3>Paper 1: Marathi, English &amp; General Knowledge (100 Questions • 200 Marks)</h3>
<div class="table-responsive-wrapper">
  <table>
    <thead>
      <tr>
        <th>Section</th>
        <th>No. of Questions</th>
        <th>Total Marks (2 Marks/Q)</th>
        <th>Weightage</th>
        <th>Core Syllabus Focus</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Marathi (मराठी)</strong></td>
        <td><strong>50</strong></td>
        <td><strong>100 Marks</strong></td>
        <td>50%</td>
        <td>Grammar (संधी, समास, प्रयोग, अलंकार, विभक्ती), Vocabulary, Idioms &amp; Proverbs (म्हणी व वाक्प्रचार), Passage Comprehension</td>
      </tr>
      <tr>
        <td><strong>English</strong></td>
        <td><strong>30</strong></td>
        <td><strong>60 Marks</strong></td>
        <td>30%</td>
        <td>Grammar (Tenses, Voice, Narration, Clauses, Prepositions), Synonyms/Antonyms, Error Spotting, Idioms, Comprehension</td>
      </tr>
      <tr>
        <td><strong>General Knowledge (GK)</strong></td>
        <td><strong>20</strong></td>
        <td><strong>40 Marks</strong></td>
        <td>20%</td>
        <td>Current Events, Maharashtra History &amp; Geography basics, Indian Polity &amp; Governance, General Awareness</td>
      </tr>
      <tr>
        <td><strong>Paper 1 Total</strong></td>
        <td><strong>100</strong></td>
        <td><strong>200 Marks</strong></td>
        <td>100%</td>
        <td>60 Minutes • -0.50 Negative Marking</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>Paper 2: General Studies, Intelligence Test &amp; Post-Relevant Topics (100 Questions • 200 Marks)</h3>
<p>Paper 2 carries <strong>100 MCQs for 200 Marks (2 marks each, 60 minutes)</strong> and spans core General Studies alongside analytical ability:</p>
<ul>
  <li><strong>Intelligence Test &amp; Mental Ability:</strong> Logical reasoning, numerical reasoning, series, coding, and analytical problem-solving.</li>
  <li><strong>Core General Studies (GS):</strong> General Science, Modern History of India (Maharashtra emphasis), Geography of India &amp; Maharashtra, Indian Polity &amp; Local Governance, Indian &amp; Maharashtra Economy, and Current Affairs.</li>
  <li><strong>Administrative &amp; Service Context:</strong> Depending on the active MPSC Combine notification and cadre rules, governance topics such as the Right to Information Act (RTI), Maharashtra Right to Public Services Act, and relevant departmental/economic concepts remain high-priority scoring zones.</li>
</ul>
<p>For a deeper look at Mains preparation, check our <a href="/2026/11/mpsc-mains-exam-pattern-2026.html">MPSC Mains Exam Pattern 2026 Strategy Guide</a> and <a href="/2026/11/mpsc-rajyaseva-combine-exam-syllabus.html">MPSC Rajyaseva &amp; Combine Syllabus Breakdown</a>.</p>

<h2>5. High-ROI Safe Score &amp; Subject Target Blueprint (2026)</h2>
<p>Based on historical Group B &amp; Group C cut-off bands (covered in detail in our <a href="/2026/11/mpsc-cut-off-marks-20222026-safe-score.html">MPSC Cut-Off Marks 2022–2026 &amp; Safe Score Analysis</a>), aiming for <strong>60–65+ net marks out of 100</strong> puts you comfortably in the safe zone across most Combine Prelims categories:</p>

<div class="table-responsive-wrapper">
  <table>
    <thead>
      <tr>
        <th>Subject</th>
        <th>Expected Qs</th>
        <th>Safe Target Score (Net Marks)</th>
        <th>Priority Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Indian Polity</strong></td>
        <td>10 – 15</td>
        <td><strong>9 – 12</strong></td>
        <td>Highest accuracy subject; revise Laxmikanth + Panchayat Raj articles thoroughly.</td>
      </tr>
      <tr>
        <td><strong>Maths &amp; Reasoning</strong></td>
        <td>13 – 15</td>
        <td><strong>10 – 12</strong></td>
        <td>Zero negative-marking risk if verified; practice 20-minute timed drills daily.</td>
      </tr>
      <tr>
        <td><strong>Current Affairs</strong></td>
        <td>12 – 15</td>
        <td><strong>8 – 11</strong></td>
        <td>Focus on last 12 months of Maharashtra schemes, awards, summits &amp; sports.</td>
      </tr>
      <tr>
        <td><strong>Economy</strong></td>
        <td>11 – 15</td>
        <td><strong>8 – 10</strong></td>
        <td>Master basic macro concepts + latest Union &amp; Maharashtra Economic Survey tables.</td>
      </tr>
      <tr>
        <td><strong>General Science</strong></td>
        <td>13 – 15</td>
        <td><strong>8 – 11</strong></td>
        <td>Prioritize State Board (6th–10th) Biology &amp; Chemistry + PYQ repeat themes.</td>
      </tr>
      <tr>
        <td><strong>Geography</strong></td>
        <td>8 – 12</td>
        <td><strong>7 – 9</strong></td>
        <td>Use maps for Maharashtra rivers, ghats, districts, soils, and cropping zones.</td>
      </tr>
      <tr>
        <td><strong>History</strong></td>
        <td>8 – 12</td>
        <td><strong>6 – 8</strong></td>
        <td>Prioritize Maharashtra social reformers, organizations, newspapers &amp; timelines.</td>
      </tr>
      <tr>
        <td><strong>Total Target</strong></td>
        <td><strong>100 Qs</strong></td>
        <td><strong>56 – 73+ Net Marks</strong></td>
        <td>Attempt ~82–88 high-confidence questions to keep accuracy above 80%.</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout callout-success">
  <div>
    <strong>Actionable 3-Step Combine 2026 Action Plan:</strong>
    <ol>
      <li><strong>Audit Your Net Score:</strong> After every mock test, compute your exact 1/4th penalty using the <a href="/p/mpsc-negative-marking-score-calculator.html">MPSC Negative Marking Score Calculator</a>.</li>
      <li><strong>Lock Your Core Books:</strong> Stick to one standard book per subject from our <a href="/2026/11/mpsc-booklist-2026-2027-complete-guide.html">MPSC Booklist 2026-27</a> and follow the <a href="/2026/11/the-ultimate-mpsc-subject-wise.html">Subject-Wise 80/20 Roadmap</a>.</li>
      <li><strong>Solve PYQs Daily:</strong> Practice real exam questions on <a href="/2026/11/mpsc-combine-group-b-maharashtra.html">Group B Maharashtra PYQs</a> and <a href="/2026/11/mpsc-group-c-combine-2026-pyq.html">Group C Combine PYQs</a>.</li>
    </ol>
  </div>
</div>

<h2>6. Frequently Asked Questions (FAQs)</h2>
${faqItems.map((item, idx) => `
<div class="qa-item">
  <div class="qa-question"><strong>Q${idx + 1}. ${item.question}</strong></div>
  <details class="qa-explanation-box">
    <summary class="qa-toggle-btn">👉 View Answer</summary>
    <div class="qa-answer is-visible">
      <p>${item.answer}</p>
    </div>
  </details>
</div>`).join('\n')}

<div class="callout callout-info">
  <div>
    <strong>Practice Free MPSC Combine Mock Tests &amp; Daily Quizzes:</strong><br/>
    Attempt full-length tests in <a href="/search/label/Mock%20Tests">MPSC Mock Tests</a>, explore <a href="/search/label/MPSC%20Prelims">MPSC Prelims PYQs</a>, or join <a href="https://t.me/MpscQuizPrep" rel="noopener noreferrer" target="_blank">@MpscQuizPrep on Telegram</a> for daily practice sets.
  </div>
</div>

<script type="application/ld+json">
${JSON.stringify(faqSchema, null, 2).replace(/[^\x00-\x7F]/g, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, '0')}`)}
</script>
`.trim();

async function run() {
  console.log('Publishing MPSC Combine Subject Wise Weightage 2026 post...');
  const res = await createPost(postTitle, postContent, postLabels);
  console.log('HTTP Status:', res.status);
  if (res.status === 200 || res.status === 201) {
    console.log('SUCCESS! Post ID:', res.data.id);
    console.log('Published URL:', res.data.url);
    console.log('Title:', res.data.title);
    console.log('Labels:', (res.data.labels || []).join(', '));
  } else {
    console.error('Publish failed:', JSON.stringify(res.data, null, 2));
    process.exit(1);
  }
}

if (require.main === module) {
  run().catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
}

module.exports = { postTitle, postLabels, postContent, faqSchema };
