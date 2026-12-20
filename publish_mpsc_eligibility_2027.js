const { createPost } = require('./blogger_tool.js');

const postTitle = 'MPSC Eligibility Criteria 2026–27: Age Limit, Attempts, Qualification & Physical Rules';

const postLabels = [
  'MPSC',
  'MPSC Rajyaseva',
  'Group B Non-Gazetted',
  'Group C Combine',
  'Syllabus',
  'Study Strategy'
];

const postContent = `
<div class="mpsc-ca-wrap">
  <p class="lead">Before spending months preparing for <strong>MPSC Rajyaseva</strong>, <strong>Combine Group B (PSI, STI, ASO)</strong>, or <strong>Group C (Clerk-Typist, Tax Assistant, Excise SI)</strong>, confirm that you meet every official eligibility rule—age limit, educational qualification, typing certification, and physical measurements. This complete 2026–27 guide consolidates the rules verified against official notifications from the <a class="ca-source-link" href="https://mpsc.gov.in/" rel="noopener noreferrer" target="_blank">Maharashtra Public Service Commission (mpsc.gov.in)</a>.</p>

  <div class="callout callout-info">
    <strong>Quick Eligibility Summary (At a Glance):</strong>
    <ul style="margin: 0.5rem 0 0 1.25rem; line-height: 1.7;">
      <li><strong>Attempts Limit:</strong> <strong>No attempt cap.</strong> The 6/9-attempt limit proposed in 2020 was withdrawn in June 2022—you may appear as many times as you wish within your category's age limit.</li>
      <li><strong>Standard Upper Age Limit:</strong> <strong>38 years (Open)</strong> and <strong>43 years (Reserved / SEBC / EWS / Orphans)</strong>; up to <strong>45 years (PwBD / Divyang)</strong> for eligible non-uniform posts.</li>
      <li><strong>PSI Age Limit:</strong> <strong>19–31 years (Open)</strong> and up to <strong>34 years (Reserved / EWS / Orphans)</strong>.</li>
      <li><strong>Education &amp; Language:</strong> Graduation from a recognized university (final-year students may sit for Prelims) plus proficiency in reading, writing, and speaking <strong>Marathi</strong>.</li>
      <li><strong>Physical Standards:</strong> Required <strong>only</strong> for uniform/enforcement cadres (DySP/ACP, PSI, Excise Sub-Inspector), not for Deputy Collector, Tahsildar, ASO, STI, or Clerk-Typist.</li>
    </ul>
  </div>

  <h2>1. MPSC Age Limit &amp; Category-Wise Relaxations (2026–27)</h2>
  <p>Your actual eligibility window in MPSC depends strictly on your category's age limit as of the <strong>cut-off date specified in each official advertisement PDF</strong> (usually linked to the notification year). Note that Maharashtra occasionally announces temporary or cycle-specific age relaxations through Government Resolutions (GRs), so always double-check the exact cut-off date inside your target advertisement.</p>

  <div class="table-responsive-wrapper">
    <table>
      <thead>
        <tr>
          <th>Category / Reservation Group</th>
          <th>Rajyaseva &amp; Combine Group B (ASO, STI) / Group C</th>
          <th>Police Sub-Inspector (PSI)</th>
          <th>Key Certificate / Condition</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Open / Unreserved (खुला प्रवर्ग)</strong></td>
          <td>18 / 19 – <strong>38 Years</strong></td>
          <td>19 – <strong>31 Years</strong></td>
          <td>Age proof (SSC certificate / School Leaving / Birth Certificate)</td>
        </tr>
        <tr>
          <td><strong>SC / ST (अनुसूचित जाती / जमाती)</strong></td>
          <td>18 / 19 – <strong>43 Years</strong> (+5 yrs)</td>
          <td>19 – <strong>34 Years</strong> (+3 yrs)</td>
          <td>Caste Certificate &amp; Caste Validity (as required)</td>
        </tr>
        <tr>
          <td><strong>OBC / VJ-NT / SBC</strong></td>
          <td>18 / 19 – <strong>43 Years</strong> (+5 yrs)</td>
          <td>19 – <strong>34 Years</strong> (+3 yrs)</td>
          <td>Caste Certificate + valid <strong>Non-Creamy Layer (NCL)</strong></td>
        </tr>
        <tr>
          <td><strong>SEBC (सामाजिक व शैक्षणिकदृष्ट्या मागास)</strong></td>
          <td>18 / 19 – <strong>43 Years</strong> (+5 yrs)</td>
          <td>Check specific advt. GR</td>
          <td>SEBC Caste Certificate + valid <strong>Non-Creamy Layer (NCL)</strong></td>
        </tr>
        <tr>
          <td><strong>EWS (आर्थिकदृष्ट्या दुर्बल घटक)</strong></td>
          <td>18 / 19 – <strong>43 Years</strong> (+5 yrs)</td>
          <td>19 – <strong>34 Years</strong> (+3 yrs)</td>
          <td>Valid Maharashtra EWS Eligibility Certificate</td>
        </tr>
        <tr>
          <td><strong>Orphans (अनाथ प्रवर्ग)</strong></td>
          <td>18 / 19 – <strong>43 Years</strong> (+5 yrs)</td>
          <td>19 – <strong>34 Years</strong> (+3 yrs)</td>
          <td>Official Women &amp; Child Development Dept. Orphan Certificate</td>
        </tr>
        <tr>
          <td><strong>Persons with Benchmark Disabilities (PwBD / दिव्यांग)</strong></td>
          <td>Up to <strong>45 Years</strong></td>
          <td><strong>Not Eligible</strong> for PSI</td>
          <td>UDID / benchmark disability certificate (40%+ where applicable)</td>
        </tr>
        <tr>
          <td><strong>Meritorious Sportspersons &amp; Ex-Servicemen</strong></td>
          <td>Additional relaxation per GR (typically up to 43–45 yrs; service yrs + 3 yrs for Ex-Servicemen)</td>
          <td>Extended relaxation (check advt., commonly up to 36–39 yrs)</td>
          <td>Competent authority sports verification / Discharge Book</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="callout callout-warning">
    <strong>Watch Out for Two Common Age-Limit Mistakes:</strong>
    <ul style="margin: 0.45rem 0 0 1.25rem; line-height: 1.65;">
      <li><strong>Minimum age differs by post:</strong> While several Group C posts start at 18 years, Rajyaseva and Group B posts (including PSI) generally require a minimum age of <strong>19 years</strong>. Always verify the exact minimum age row in the advertisement.</li>
      <li><strong>Non-Creamy Layer (NCL) validity window:</strong> OBC, VJ-NT, SBC, and SEBC candidates claiming age relaxation or reservation must hold a valid NCL certificate covering the exact financial year stated in the notification—expired certificates can cancel reservation claims during document verification.</li>
    </ul>
  </div>

  <h2>2. Number of Attempts in MPSC (Myth vs Official Rule)</h2>
  <p>Many aspirants still see outdated articles claiming MPSC restricts candidates to <em>6 attempts (Open)</em> or <em>9 attempts (OBC/Backward classes)</em>. Here is the factual timeline:</p>
  <ul style="margin: 0.5rem 0 1rem 1.25rem; line-height: 1.75;">
    <li><strong>Late 2020:</strong> MPSC briefly proposed capping exam attempts (6 for Open, 9 for backward classes, unlimited for SC/ST).</li>
    <li><strong>June 2022 onwards:</strong> MPSC <strong>officially withdrew</strong> the attempt-limit rule.</li>
    <li><strong>Current Rule (2026–27):</strong> There is <strong>no cap on the number of attempts</strong> for Rajyaseva, Combine Group B, or Combine Group C. Only the upper age limit and post-specific conditions apply.</li>
  </ul>

  <h2>3. Educational Qualifications &amp; Typing Requirements (Post-Wise)</h2>
  <p>A recognized Bachelor's degree in any discipline qualifies you for most MPSC posts, but Group C clerical and tax cadres enforce mandatory <strong>government-recognized typing speed certificates</strong> (such as GCC-TBC).</p>

  <div class="table-responsive-wrapper">
    <table>
      <thead>
        <tr>
          <th>Exam / Post</th>
          <th>Minimum Qualification</th>
          <th>Marathi Requirement</th>
          <th>Extra Skill / Technical Requirement</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Rajyaseva (State Services)</strong><br/><em>Dy. Collector, DySP, Tahsildar, BDO, etc.</em></td>
          <td>Bachelor's degree from a recognized university</td>
          <td>Reading, writing &amp; speaking Marathi mandatory</td>
          <td>Select technical posts (e.g., Accounts/Finance) may list preferred commerce/accounting degrees</td>
        </tr>
        <tr>
          <td><strong>Group B: ASO / STI / PSI</strong><br/><em>Non-Gazetted Combine</em></td>
          <td>Bachelor's degree in any stream</td>
          <td>Reading, writing &amp; speaking Marathi mandatory</td>
          <td><strong>PSI only:</strong> Physical measurements + physical test + interview stage</td>
        </tr>
        <tr>
          <td><strong>Group C: Clerk-Typist (लिपिक-टंकलेखक)</strong></td>
          <td>Bachelor's degree (note: check advt. for any departmental updates)</td>
          <td>Proficient in Marathi</td>
          <td>Govt. typing certificate: <strong>Marathi 30 WPM OR English 40 WPM</strong> + skill test</td>
        </tr>
        <tr>
          <td><strong>Group C: Tax Assistant (कर सहायक)</strong></td>
          <td>Bachelor's degree in any stream</td>
          <td>Proficient in Marathi</td>
          <td>Govt. typing certificate: <strong>Marathi 30 WPM AND English 40 WPM</strong> (both required)</td>
        </tr>
        <tr>
          <td><strong>Group C: Excise Sub-Inspector (उत्पादन शुल्क उपनिरीक्षक)</strong></td>
          <td>Bachelor's degree in any stream</td>
          <td>Proficient in Marathi</td>
          <td>Physical measurements required (height, chest/weight)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p><strong>Can final-year degree students apply?</strong> Yes—MPSC generally permits final-year students to appear in the Preliminary Examination, provided they produce proof of passing the qualifying degree by the deadline printed in the Mains application notification. Do not confuse the Prelims form date with the Mains eligibility cutoff.</p>

  <h2>4. Physical Standards for Uniform Posts (Height, Chest &amp; Weight)</h2>
  <p>Only uniform and enforcement services enforce physical measurements. Measurements are checked <strong>barefoot</strong>, and falling short by even a fraction of a centimeter leads to disqualification—verify your exact numbers early before locking your preparation solely onto PSI or DySP.</p>

  <div class="table-responsive-wrapper">
    <table>
      <thead>
        <tr>
          <th>Post</th>
          <th>Male — Height</th>
          <th>Male — Chest</th>
          <th>Female — Height</th>
          <th>Female — Weight / Chest</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>PSI (Police Sub-Inspector)</strong></td>
          <td>Min. <strong>165 cm</strong></td>
          <td>Min. <strong>79 cm</strong> unexpanded + <strong>5 cm</strong> expansion</td>
          <td>Min. <strong>157 cm</strong></td>
          <td>No chest standard prescribed</td>
        </tr>
        <tr>
          <td><strong>DySP / ACP (Rajyaseva)</strong></td>
          <td>Min. <strong>165 cm</strong></td>
          <td>Min. <strong>84 cm</strong> unexpanded + <strong>5 cm</strong> expansion</td>
          <td>Min. <strong>157 cm</strong></td>
          <td>No chest standard prescribed</td>
        </tr>
        <tr>
          <td><strong>State Excise Sub-Inspector (Group C)</strong></td>
          <td>Min. <strong>165 cm</strong></td>
          <td>Min. <strong>79 cm</strong> unexpanded + <strong>5 cm</strong> expansion</td>
          <td>Min. <strong>155 cm</strong></td>
          <td>Min. <strong>50 kg</strong> weight</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p><em>Note:</em> Limited relaxations in height or chest criteria may apply to specific scheduled-tribe or hill-region candidates as published in the official notification PDF. For administrative posts such as Deputy Collector, Tahsildar, ASO, STI, and Clerk-Typist, there are <strong>no height or chest requirements</strong>.</p>

  <h2>5. Pre-Application Document Checklist (For mpsconline.gov.in Profile)</h2>
  <p>Keep scanned, legible copies ready before updating your profile on the <a class="ca-source-link" href="https://mpsconline.gov.in/" rel="noopener noreferrer" target="_blank">MPSC Online Portal (mpsconline.gov.in)</a>. Mismatched spellings between your SSC marksheet and Aadhaar/Caste certificates are among the most common reasons for verification delays.</p>
  <div class="callout callout-success">
    <strong>Documents to Verify Before Applying:</strong>
    <ol style="margin: 0.45rem 0 0 1.25rem; line-height: 1.75;">
      <li><strong>Age &amp; Identity Proof:</strong> SSC (10th) passing certificate/marksheet, Aadhaar/PAN/Passport with consistent name spelling.</li>
      <li><strong>Maharashtra Domicile Certificate:</strong> Mandatory when claiming state reservation, age relaxation, or fee concession.</li>
      <li><strong>Educational Certificates:</strong> HSC (12th) and Graduation degree/final-year marksheets (or bonafide proof if awaiting result).</li>
      <li><strong>Category &amp; NCL / EWS Certificates:</strong> Caste Certificate, Caste Validity (when applicable), valid <strong>Non-Creamy Layer (NCL)</strong> for OBC/VJ-NT/SBC/SEBC, or valid <strong>EWS</strong> certificate.</li>
      <li><strong>Marathi Proficiency Proof:</strong> SSC Marathi subject pass record or recognized Marathi language proficiency proof.</li>
      <li><strong>Skill / Special Quota Documents:</strong> GCC-TBC typing certificate (30/40 WPM for Clerk-Typist / Tax Assistant), UDID/PwBD certificate, Orphan certificate, Sports verification, or Ex-Servicemen discharge records.</li>
    </ol>
  </div>

  <h2>6. Frequently Asked Questions (MPSC Eligibility 2026–27)</h2>

  <div class="qa-item">
    <details class="qa-explanation-box" open="open">
      <summary class="qa-toggle-btn">Is there a maximum number of attempts for MPSC Rajyaseva or Combine?</summary>
      <div class="qa-answer is-visible">No. MPSC withdrew its 6/9-attempt limit rule in June 2022. You can attempt Rajyaseva, Group B, and Group C as many times as you want, provided you stay within the upper age limit for your category.</div>
    </details>
  </div>

  <div class="qa-item">
    <details class="qa-explanation-box">
      <summary class="qa-toggle-btn">Can a candidate with 163 cm height apply for MPSC Combine Group B?</summary>
      <div class="qa-answer is-visible">Yes, you can apply for <strong>ASO</strong> and <strong>STI</strong> (which have no height or chest requirements). However, you would not meet the general 165 cm male standard for <strong>PSI</strong> unless covered by a specific category relaxation in the official advertisement.</div>
    </details>
  </div>

  <div class="qa-item">
    <details class="qa-explanation-box">
      <summary class="qa-toggle-btn">Are candidates from other Indian states eligible to apply for MPSC?</summary>
      <div class="qa-answer is-visible">Indian citizens who meet the educational qualification, age limit, and <strong>Marathi language proficiency</strong> (reading, writing, and speaking) may apply under the Open/Unreserved category. Maharashtra reservation benefits and state category age relaxations require Maharashtra domicile and valid state certificates.</div>
    </details>
  </div>

  <div class="qa-item">
    <details class="qa-explanation-box">
      <summary class="qa-toggle-btn">Do I need both Marathi 30 WPM and English 40 WPM typing certificates for Group C?</summary>
      <div class="qa-answer is-visible">For <strong>Tax Assistant</strong>, yes—both Marathi (30 WPM) and English (40 WPM) certificates are required. For <strong>Clerk-Typist</strong>, either Marathi (30 WPM) or English (40 WPM) qualifies as per standard notification rules.</div>
    </details>
  </div>

  <div class="qa-item">
    <details class="qa-explanation-box">
      <summary class="qa-toggle-btn">Where should I verify final eligibility rules before paying the exam fee?</summary>
      <div class="qa-answer is-visible">Always download and read the exact advertisement PDF under <em>Advts / Notifications</em> on <a class="ca-source-link" href="https://mpsc.gov.in/" rel="noopener noreferrer" target="_blank">mpsc.gov.in</a>, as age cut-off dates, GR-based relaxations, and post-specific conditions apply per recruitment cycle.</div>
    </details>
  </div>

  <h2>7. Next Steps in Your MPSC Preparation</h2>
  <p>Once you confirm your eligible target posts, lock in the right exam syllabus, weightage priorities, and daily practice routine using these guides:</p>
  <div class="callout callout-info">
    <strong>Recommended Study Resources on MPSC PYQ:</strong>
    <ul style="margin: 0.5rem 0 0 1.25rem; line-height: 1.7;">
      <li><a href="/2026/11/mpsc-combine-subject-wise-weightage.html">MPSC Combine Subject-Wise Weightage 2026 (Prelims &amp; Mains)</a></li>
      <li><a href="/2026/11/mpsc-rajyaseva-combine-exam-syllabus.html">MPSC Rajyaseva &amp; Combine Syllabus 2026 Breakdown</a></li>
      <li><a href="/2026/11/mpsc-mains-exam-pattern-2026.html">MPSC Mains Exam Pattern 2026 &amp; Preparation Strategy</a></li>
      <li><a href="/2026/11/mpsc-cut-off-marks-20222026-safe-score.html">MPSC Cut-Off Marks (2022–2026) &amp; Safe Score Analysis</a></li>
      <li><a href="/2026/11/mpsc-booklist-2026-2027-complete-guide.html">MPSC Booklist 2026–27: Standard Reference Books</a></li>
      <li><a href="/p/mpsc-negative-marking-score-calculator.html">MPSC Negative Marking &amp; Score Calculator</a></li>
      <li><a href="/p/mpsc-study-hub-all-pyq-question-papers.html">MPSC Study Hub (All PYQ Question Papers &amp; Guides)</a></li>
      <li><a href="/search/label/Current%20Affairs">Daily MPSC Current Affairs Quizzes</a></li>
    </ul>
  </div>

  <p style="font-size: 0.875rem; color: #64748b; margin-top: 1.5rem;"><em>Disclaimer &amp; Sources:</em> This guide summarizes standard eligibility provisions from the official <a class="ca-source-link" href="https://mpsc.gov.in/" rel="noopener noreferrer" target="_blank">mpsc.gov.in</a> portal and <a class="ca-source-link" href="https://mpsconline.gov.in/" rel="noopener noreferrer" target="_blank">mpsconline.gov.in</a> registration instructions. Always cross-verify advertisement-specific age cut-offs, GR relaxations, and reservation rules in the latest official PDF before applying.</p>
</div>
`.trim();

async function run() {
  console.log('Publishing MPSC Eligibility Criteria 2026–27 post...');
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

module.exports = { postTitle, postLabels, postContent };
