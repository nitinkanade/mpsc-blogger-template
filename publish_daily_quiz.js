const https = require('https');
const { createPost } = require('./blogger_tool.js');

const QUIZ_SOURCE_URL = 'https://nitinkanade.github.io/news/data/current.json';

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error(`Failed to parse JSON: ${e.message}`, { cause: e }));
        }
      });
    }).on('error', reject);
  });
}

function escapeHtml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function safeHttpUrl(url) {
  if (typeof url !== 'string') return '';
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
  } catch {
    return '';
  }
}

function getSourceHostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'Primary Source';
  }
}

function generateQuizHtml(quizData) {
  const { date, topic, quiz, totalQuestions, source } = quizData;

  let html = `
<div class="mpsc-ca-wrap quiz-container">
  <div class="callout callout-info">
    <h3 style="margin: 0 0 8px 0; font-size: 20px;">📅 MPSC Daily Current Affairs Practice Test (${escapeHtml(date)})</h3>
    <p style="margin: 0; font-size: 15px; line-height: 1.6;">
      महाराष्ट्र लोकसेवा आयोगाच्या (MPSC) सर्व स्पर्धा परीक्षांसाठी अत्यंत महत्त्वाच्या दैनिक चालू घडामोडींवर आधारित सराव प्रश्नोत्तरे व सविस्तर स्पष्टीकरण. योग्य उत्तरावर क्लिक करून तुमचा स्कोअर तपासा.
    </p>
  </div>

  <div class="quiz-summary" style="margin-bottom: 25px; padding: 12px 18px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; font-weight: 500; color: #475569; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
    <span>🎯 विषय: <strong>${escapeHtml(topic || 'चालू घडामोडी (Current Affairs)')}</strong></span>
    <span>❓ एकूण प्रश्न: <strong>${escapeHtml(String(totalQuestions || quiz.length))}</strong></span>
    <span>⏱️ परीक्षा: <strong>MPSC राज्यसेवा / संयुक्त गट ब आणि क</strong></span>
  </div>

  <div class="qa-list">
`;

  quiz.forEach((q, index) => {
    const qNum = index + 1;
    const correctLetter = ['A', 'B', 'C', 'D'][q.correctAnswer] || 'A';
    const correctText = q.options[q.correctAnswer] || '';
    const sourceUrl = safeHttpUrl(q.sourceUrl);
    const sourceLabel = sourceUrl ? getSourceHostLabel(sourceUrl) : '';

    html += `
    <div class="qa-item" id="q${qNum}" data-correct="${correctLetter}">
      <div class="qa-question">
        <span class="exam-update-pill">प्रश्न ${qNum}${q.category ? ` | ${escapeHtml(q.category)}` : ''}${q.difficulty ? ` | ${escapeHtml(q.difficulty)}` : ''}</span><br/>
        ${escapeHtml(q.question)}
      </div>

      <div class="qa-options">
`;

    q.options.forEach((opt, optIdx) => {
      const letter = ['A', 'B', 'C', 'D'][optIdx];
      html += `        <div class="qa-option" data-opt="${letter}">
          <strong>(${letter})</strong> ${escapeHtml(opt)}
        </div>\n`;
    });

    html += `      </div>

      <details class="qa-explanation-box">
        <summary class="qa-toggle-btn">👉 उत्तर आणि सविस्तर स्पष्टीकरण पहा</summary>
        <div class="qa-answer is-visible">
          <p style="margin: 0 0 6px 0; font-weight: 700;">
            ✓ योग्य उत्तर: पर्याय (${correctLetter}) - ${escapeHtml(correctText)}
          </p>
          <div style="margin: 0;">
            <strong>स्पष्टीकरण:</strong> ${escapeHtml(q.explanation)}
          </div>
          ${sourceUrl ? `<p class="ca-source-row"><strong>अधिकृत संदर्भ स्रोत:</strong> <a class="ca-source-link" href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sourceLabel)}</a></p>` : ''}
        </div>
      </details>
    </div>
`;
  });

  html += `
  </div>

  ${source ? `<div class="callout callout-success"><strong>संदर्भ स्रोत (Sources):</strong> ${escapeHtml(source)}</div>` : ''}

  <div class="callout callout-warning">
    <strong>विद्यार्थ्यांसाठी महत्त्वाचे अभ्यास साहित्य व टूल्स:</strong>
    <ul style="margin: 0.45rem 0 0 1.2rem;">
      <li><a href="/p/mpsc-study-hub-all-pyq-question-papers.html">MPSC Study Hub (सर्व PYQ प्रश्नपत्रिका व नोट्स)</a></li>
      <li><a href="/2026/11/mpsc-combine-subject-wise-weightage.html">MPSC Combine विषयनिहाय गुण विभागणी 2026</a></li>
      <li><a href="/p/mpsc-negative-marking-score-calculator.html">MPSC निगेटिव्ह मार्किंग गुण कॅल्क्युलेटर</a></li>
      <li><a href="/search/label/Current%20Affairs">दैनिक MPSC चालू घडामोडी प्रश्नसंच (सर्व दिवस)</a></li>
    </ul>
  </div>

  <div style="background: linear-gradient(135deg, #0088cc, #006699); color: white; padding: 22px; border-radius: 10px; text-align: center; margin-top: 30px;">
    <h4 style="margin: 0 0 8px 0; font-size: 18px; color: #ffffff;">📱 अधिक मोफत MPSC सराव चाचण्यांसाठी</h4>
    <p style="margin: 0 0 15px 0; font-size: 14px; opacity: 0.95;">
      दररोज चालू घडामोडी आणि सर्व विषयांच्या मोफत क्विझसाठी आमचे टेलिग्राम चॅनेल जॉइन करा आणि ॲप डाउनलोड करा!
    </p>
    <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
      <a href="https://t.me/MpscQuizPrep" target="_blank" rel="noopener noreferrer" style="background: white; color: #0088cc; padding: 10px 20px; border-radius: 6px; font-weight: 600; text-decoration: none;">
        👉 Join Telegram Channel
      </a>
      <a href="https://play.google.com/store/apps/details?id=in.ni18.mpsc.quiz" target="_blank" rel="noopener noreferrer" style="background: #10b981; color: white; padding: 10px 20px; border-radius: 6px; font-weight: 600; text-decoration: none;">
        📲 Download Android App
      </a>
    </div>
  </div>
</div>
`;

  return html;
}

async function publishTodayQuiz() {
  try {
    console.log('Fetching quiz data from:', QUIZ_SOURCE_URL);
    const data = await fetchJson(QUIZ_SOURCE_URL);
    console.log(`Fetched quiz for date: ${data.date}, total: ${data.totalQuestions}`);

    const title = `MPSC Daily Current Affairs Quiz: ${data.date} (१० महत्त्वाचे सराव प्रश्न व उत्तरे)`;
    const content = generateQuizHtml(data);
    const labels = ['Current Affairs', 'Daily Quiz', 'MPSC Prelims', 'Practice Test'];

    console.log(`Publishing post: "${title}"...`);
    const result = await createPost(title, content, labels);

    if (result.status === 200) {
      console.log('SUCCESS! Published successfully.');
      console.log('Post URL:', result.data.url);
      return result.data;
    } else {
      console.error('Failed to publish post:', result);
      return null;
    }
  } catch (err) {
    console.error('Error during quiz publishing:', err);
  }
}

if (require.main === module) {
  publishTodayQuiz();
}

module.exports = { publishTodayQuiz, generateQuizHtml };
