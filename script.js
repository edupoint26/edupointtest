/* EDUPOINT – Online Test Portal */

const CONFIG = {
  ADMIN_PIN: "9879",
  STORAGE_KEY: "edupoint_data_v1"
};

const LETTERS = "ABCD";

/* Load permanent tests from tests.js */

function getPredefinedTests() {
  return (window.PREDEFINED_TESTS || []).map(t => ({
    ...structuredClone(t),
    isPredefined: true
  }));
}

/* Application state */

let db = loadDb();
let candidate = null;
let exam = null;
let lastResult = null;
let adminOk = false;
let adminTab = "tests";
let qTestId = null;
let selectedSchoolClass = null;
let selectedSchoolSubject = null;
let selectedSchoolResource = null;
let selectedGeneralCategory = null;
let schoolLanguage = "en";

const SCHOOL_CLASSES = [5, 6, 7, 8, 9, 10];
const SCHOOL_SUBJECTS = [
  { id: "assamese", en: "Assamese", as: "অসমীয়া", icon: "অ" },
  { id: "english", en: "English", as: "ইংৰাজী", icon: "A" },
  { id: "mathematics", en: "Mathematics", as: "গণিত", icon: "∑" },
  { id: "science", en: "General Science", as: "সাধাৰণ বিজ্ঞান", icon: "⚗" },
  { id: "social-science", en: "Social Science", as: "সমাজ বিজ্ঞান", icon: "🌏" },
  { id: "additional-language", en: "Additional Language", as: "অতিৰিক্ত ভাষা", icon: "文" }
];
const SCHOOL_RESOURCES = [
  { id: "notes", en: "Study Notes", as: "অধ্যয়নৰ টোকা", descEn: "Chapter-wise notes and explanations", descAs: "অধ্যায়ভিত্তিক টোকা আৰু ব্যাখ্যা", icon: "📖" },
  { id: "solutions", en: "Textbook Solutions", as: "পাঠ্যপুথিৰ সমাধান", descEn: "Textbook exercise solutions", descAs: "পাঠ্যপুথিৰ অনুশীলনীৰ সমাধান", icon: "📝" },
  { id: "qa", en: "Questions & Answers", as: "প্ৰশ্নোত্তৰ", descEn: "Short and long-answer questions", descAs: "চমু আৰু দীঘল প্ৰশ্নোত্তৰ", icon: "❔" },
  { id: "exercises", en: "Exercises", as: "অনুশীলনী", descEn: "Additional practice exercises", descAs: "অতিৰিক্ত অনুশীলন", icon: "✍️" },
  { id: "tests", en: "Chapter-wise Tests", as: "অধ্যায়ভিত্তিক পৰীক্ষা", descEn: "Check your understanding", descAs: "নিজৰ বুজাবুজি পৰীক্ষা কৰক", icon: "✓" }
];
const GENERAL_CATEGORIES = [
  { id: "science", en: "Science & Technology", as: "বিজ্ঞান আৰু প্ৰযুক্তি", icon: "🔬" },
  { id: "history", en: "History", as: "ইতিহাস", icon: "🏛️" },
  { id: "geography", en: "Geography", as: "ভূগোল", icon: "🌍" },
  { id: "environment", en: "Nature & Environment", as: "প্ৰকৃতি আৰু পৰিৱেশ", icon: "🌿" },
  { id: "everyday", en: "Everyday Knowledge", as: "দৈনন্দিন জ্ঞান", icon: "💡" },
  { id: "brain", en: "Puzzles & Logical Thinking", as: "সাঁথৰ আৰু যুক্তি চিন্তা", icon: "🧩" }
];

const $ = id => document.getElementById(id);

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

const uid = prefix =>
  prefix + "-" + Date.now().toString(36) +
  Math.random().toString(36).slice(2, 6);

const fail = (id, msg) => {
  $(id).textContent = msg;
  return false;
};

/* ---------- Storage ---------- */

function loadDb() {
  let saved = null;

  try {
    saved = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY));
  } catch (e) {}

  const predefined = getPredefinedTests();
  const predefinedIds = new Set(predefined.map(t => t.id));

  const savedTests =
    saved && Array.isArray(saved.tests) ? saved.tests : [];

  const customTests = savedTests.filter(t =>
    t && !t.isPredefined && !predefinedIds.has(t.id)
  );

  return {
    tests: [...predefined, ...customTests]
  };
}

function persist() {
  try {
    localStorage.setItem(
      CONFIG.STORAGE_KEY,
      JSON.stringify(db)
    );
  } catch (e) {
    alert("Could not save data. Browser storage may be full or disabled.");
  }

  refreshAdmin();
}

/* ---------- Views and navigation ---------- */

function show(view) {
  document.querySelectorAll(".view").forEach(v =>
    v.classList.toggle("active", v.id === "view-" + view)
  );

  window.scrollTo(0, 0);
}

function go(view) {
  if (view === "dashboard") return renderDashboard();
  if (view === "competitive") return renderCompetitiveExams();
  if (view === "school") return renderSchoolClasses();
  if (view === "general") return renderGeneralCategories();

  if (view === "result")
    return lastResult ? show("result") : show("home");

  if (view === "admin") return renderAdmin();

  show(view);
}

document.addEventListener("click", e => {
  const el = e.target.closest("button, [data-go]");
  if (!el) return;

  const d = el.dataset;

  if (d.go !== undefined) go(d.go);
  else if (d.schoolClass !== undefined) openSchoolClass(Number(d.schoolClass));
  else if (d.schoolSubject !== undefined) openSchoolSubject(d.schoolSubject);
  else if (d.schoolResource !== undefined) openSchoolResource(d.schoolResource);
  else if (d.schoolBack !== undefined) show(d.schoolBack);
  else if (d.generalCategory !== undefined) openGeneralCategory(d.generalCategory);
  else if (d.instr !== undefined) showInstructions(d.instr);
  else if (d.start !== undefined) startExam(d.id);
  else if (d.opt !== undefined) answer(Number(d.opt));
  else if (d.jump !== undefined) jumpTo(Number(d.jump));
  else if (d.nav !== undefined) move(Number(d.nav));
  else if (d.submit !== undefined) submitExam(false);
  else if (d.cert !== undefined) showCertificate();
  else if (d.print !== undefined) window.print();
  else if (d.logout !== undefined) {
    adminOk = false;
    show("home");
  }
  else if (d.tab) switchTab(d.tab);
  else if (d.act) testAction(d.act, d.id);
  else if (d.qact) questionAction(d.qact, d.id);
  else if (d.export !== undefined) exportData();
  else if (d.restore !== undefined) restoreStarter();
});

$("schoolLanguage").addEventListener("change", e => {
  schoolLanguage = e.target.value;
  renderSchoolClasses();
});

window.addEventListener("beforeunload", e => {
  if (exam) {
    e.preventDefault();
    e.returnValue = "";
  }
});

/* ---------- Registration ---------- */

$("regForm").addEventListener("submit", e => {
  e.preventDefault();

  const v = id => $(id).value.trim();

  const name = v("r-name");
  const age = v("r-age");
  const qual = v("r-qual");
  const state = v("r-state");
  const district = v("r-district");

  if (!name || !age || !qual || !state || !district)
    return fail("regError", "Please complete all fields.");

  const ageNum = Number(age);

  if (!Number.isInteger(ageNum) || ageNum < 14 || ageNum > 30)
    return fail("regError", "Age must be a whole number from 14 to 30.");

  $("regError").textContent = "";

  candidate = {
    id: `EDU-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
    name,
    age: ageNum,
    qual,
    state,
    district
  };

  e.target.reset();
  renderDashboard();
});

/* ---------- Dashboard ---------- */

function renderDashboard() {
  if (!candidate) return show("register");

  db = loadDb();

  const c = candidate;

  const fields = [
    ["Candidate ID", c.id],
    ["Age", c.age],
    ["Qualification", c.qual],
    ["State", c.state],
    ["District", c.district]
  ];

  $("dashInfo").innerHTML = `
    <h2>Welcome, ${esc(c.name)}</h2>
    <div class="info-grid">
      ${fields.map(([k, v]) => `
        <div>
          <span>${k}</span>
          <strong>${esc(v)}</strong>
        </div>
      `).join("")}
    </div>
  `;

  // Examination listings are shown only inside the Competitive Examinations page.
  // Remove the old test list placeholders from the dashboard if they exist.
  $("competitiveHeading")?.remove();
  $("testList")?.remove();

  const pathCards = `
    <div class="path-section">
    <h3 class="section-title">Choose your learning section</h3>
    <div class="path-grid">
      <article class="card path-card school-path">
        <div class="path-icon">🎓</div>
        <span class="pill">Classes 5–10</span>
        <h3>School Education</h3>
        <p>SEBA / Assam State Board study materials, notes and learning resources.</p>
        <button class="btn primary full" data-go="school">Explore School Education</button>
      </article>
      <article class="card path-card exam-path">
        <div class="path-icon">🏆</div>
        <span class="pill">Job preparation</span>
        <h3>Competitive Examinations</h3>
        <p>Prepare with mock tests and practice examinations.</p>
        <button class="btn primary full" data-go="competitive">View Examinations</button>
      </article>
      <article class="card path-card general-path">
        <div class="path-icon">🌍</div>
        <span class="pill">For curious minds</span>
        <h3>General Knowledge &amp; Learning</h3>
        <p>Explore science, history, geography, nature and more.</p>
        <button class="btn primary full" data-go="general">Explore General Learning</button>
      </article>
    </div>
    </div>
  `;
  document.querySelector("#view-dashboard .path-section")?.remove();
  $("dashInfo").insertAdjacentHTML("afterend", pathCards);

  show("dashboard");
}

/* ---------- Competitive Examinations ---------- */

function ensureCompetitiveView() {
  let view = $("view-competitive");

  if (!view) {
    view = document.createElement("section");
    view.id = "view-competitive";
    view.className = "view";
    view.innerHTML = `
      <div class="card">
        <button class="link" data-go="dashboard">← Back to Dashboard</button>
        <p class="eyebrow">JOB PREPARATION</p>
        <h2>Competitive Examinations</h2>
        <p class="muted">Choose an examination to view its instructions and begin.</p>
        <div id="competitiveTestList" class="grid"></div>
      </div>
    `;
    document.querySelector("main").appendChild(view);
  }

  return view;
}

function renderCompetitiveExams() {
  if (!candidate) return show("register");

  db = loadDb();
  ensureCompetitiveView();

  const active = db.tests.filter(t =>
    t.active && Array.isArray(t.questions) && t.questions.length > 0
  );

  const list = $("competitiveTestList");

  list.innerHTML = active.length
    ? active.map(t => `
      <article class="card test">
        <span class="pill">${esc(t.subject)}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.description || "")}</p>
        <ul class="meta">
          <li>${t.questions.length} questions</li>
          <li>${t.duration} min</li>
          <li>Pass: ${t.passPct}%</li>
        </ul>
        <div class="btn-row">
          <button class="btn primary" data-instr="${esc(t.id)}">
            View Instructions
          </button>
        </div>
      </article>
    `).join("")
    : `
      <div class="card empty">
        No examinations are available right now. Please check back later.
      </div>
    `;

  show("competitive");
}

/* ---------- School Education navigation ---------- */
function renderSchoolClasses() {
  $("schoolLanguage").value = schoolLanguage;
  const isAs = schoolLanguage === "as";
  $("schoolClassGrid").innerHTML = SCHOOL_CLASSES.map(n => `
    <button class="learning-tile class-tile" data-school-class="${n}">
      <span class="tile-symbol">${n}</span>
      <strong>${isAs ? `শ্ৰেণী ${n}` : `Class ${n}`}</strong>
      <span>${isAs ? "অধ্যয়নৰ সামগ্ৰী" : "Learning materials"}</span>
    </button>
  `).join("");
  show("school");
}

function openSchoolClass(classNo) {
  selectedSchoolClass = classNo;
  const isAs = schoolLanguage === "as";
  $("schoolSubjectsTitle").textContent = isAs ? `শ্ৰেণী ${classNo} – বিষয়সমূহ` : `Class ${classNo} – Subjects`;
  $("schoolSubjectGrid").innerHTML = SCHOOL_SUBJECTS.map(subject => `
    <button class="learning-tile subject-tile" data-school-subject="${subject.id}">
      <span class="tile-symbol">${subject.icon}</span>
      <strong>${isAs ? subject.as : subject.en}</strong>
      <span>${isAs ? "বিষয়ৰ সামগ্ৰী চাওক" : "Open subject resources"}</span>
    </button>
  `).join("");
  show("school-subjects");
}

function openSchoolSubject(subjectId) {
  selectedSchoolSubject = SCHOOL_SUBJECTS.find(s => s.id === subjectId);
  if (!selectedSchoolSubject) return;
  const isAs = schoolLanguage === "as";
  $("schoolSubjectCrumb").textContent = isAs ? `শ্ৰেণী ${selectedSchoolClass}` : `CLASS ${selectedSchoolClass}`;
  $("schoolSubjectTitle").textContent = isAs ? selectedSchoolSubject.as : selectedSchoolSubject.en;
  $("schoolResourceGrid").innerHTML = SCHOOL_RESOURCES.map(resource => `
    <button class="learning-tile resource-tile" data-school-resource="${resource.id}">
      <span class="tile-symbol">${resource.icon}</span>
      <strong>${isAs ? resource.as : resource.en}</strong>
      <span>${isAs ? resource.descAs : resource.descEn}</span>
    </button>
  `).join("");
  show("school-subject");
}

function openSchoolResource(resourceId) {
  selectedSchoolResource = SCHOOL_RESOURCES.find(r => r.id === resourceId);
  if (!selectedSchoolResource || !selectedSchoolSubject) return;
  const isAs = schoolLanguage === "as";
  const resourceName = isAs ? selectedSchoolResource.as : selectedSchoolResource.en;
  const subjectName = isAs ? selectedSchoolSubject.as : selectedSchoolSubject.en;
  $("schoolContentCrumb").textContent = isAs
    ? `শ্ৰেণী ${selectedSchoolClass} • ${subjectName}`
    : `CLASS ${selectedSchoolClass} • ${subjectName}`;
  $("schoolContentTitle").textContent = resourceName;
  const empty = document.querySelector("#view-school-content .empty-content");
  empty.querySelector("h3").textContent = isAs ? "শিক্ষণ সামগ্ৰী পিছত যোগ কৰা হ’ব" : "Content will be added here";
  empty.querySelector("p").textContent = isAs
    ? "এই পৃষ্ঠাত পিছত আপোনাৰ টোকা আৰু শিক্ষণ সামগ্ৰী যোগ কৰিব পাৰিব।"
    : "This page is ready for your notes and learning materials. You can add the content later without changing the website navigation.";
  show("school-content");
}

function renderGeneralCategories() {
  const isAs = false;
  $("generalCategoryGrid").innerHTML = GENERAL_CATEGORIES.map(category => `
    <button class="learning-tile subject-tile" data-general-category="${category.id}">
      <span class="tile-symbol">${category.icon}</span>
      <strong>${isAs ? category.as : category.en}</strong>
      <span>${isAs ? "বিষয়টো অন্বেষণ কৰক" : "Explore this topic"}</span>
    </button>
  `).join("");
  show("general");
}

function openGeneralCategory(categoryId) {
  selectedGeneralCategory = GENERAL_CATEGORIES.find(c => c.id === categoryId);
  if (!selectedGeneralCategory) return;
  const isAs = false;
  $("generalContentTitle").textContent = isAs ? selectedGeneralCategory.as : selectedGeneralCategory.en;
  const empty = document.querySelector("#view-general-content .empty-content");
  empty.querySelector("h3").textContent = isAs ? "সামগ্ৰী পিছত যোগ কৰা হ’ব" : "Content will be added here";
  empty.querySelector("p").textContent = isAs
    ? "এই শাখাত পিছত প্ৰবন্ধ, ব্যাখ্যা, তথ্য আৰু কুইজ যোগ কৰিব পাৰিব।"
    : "This section is ready for articles, explanations, facts and quizzes. Learning materials can be added later.";
  show("general-content");
}

/* ---------- Instructions ---------- */

function showInstructions(id) {
  const t = db.tests.find(x => x.id === id);

  if (!t || !t.active || !t.questions.length)
    return renderCompetitiveExams();

  $("instBody").innerHTML = `
    <h2>${esc(t.title)}</h2>

    <ul class="meta big-meta">
      <li><b>${t.questions.length}</b> questions</li>
      <li><b>${t.duration}</b> minutes</li>
      <li>Pass mark <b>${t.passPct}%</b></li>
    </ul>

    <h3>Important rules</h3>

    <ul class="rules">
      <li>Each question has four options (A to D).
      Select one answer by clicking it.</li>

      <li>Use Next, Previous or the question navigator
      to move between questions.</li>

      <li>Do not refresh or close the page during the examination.</li>

      <li>The examination is submitted automatically
      when time reaches zero.</li>

      <li>You can submit early. Unanswered questions
      will be confirmed before submission.</li>
    </ul>
  `;

  $("startBtn").dataset.id = id;

  show("instructions");
}

/* ---------- Examination ---------- */

function startExam(id) {
  const t = db.tests.find(x => x.id === id);

  if (!t || !t.active || !t.questions.length || !candidate)
    return renderCompetitiveExams();

  clearInterval(exam && exam.timer);

  exam = {
    test: t,
    answers: t.questions.map(() => -1),
    index: 0,
    startedAt: Date.now(),
    endAt: Date.now() + t.duration * 60000,
    timer: null
  };

  $("examTitle").textContent = t.title;
  $("examCand").textContent =
    `${candidate.name} · ${candidate.id}`;

  $("qTotal").textContent = t.questions.length;

  $("navGrid").innerHTML = t.questions.map((_, i) =>
    `<button data-jump="${i}">${i + 1}</button>`
  ).join("");

  renderQ();
  show("exam");
  tick();

  exam.timer = setInterval(tick, 1000);
}

function tick() {
  if (!exam) return;

  const left = Math.max(
    0,
    Math.ceil((exam.endAt - Date.now()) / 1000)
  );

  const el = $("timer");

  el.textContent =
    `${String(Math.floor(left / 60)).padStart(2, "0")}:` +
    `${String(left % 60).padStart(2, "0")}`;

  el.classList.toggle("low", left <= 60);

  if (left === 0) submitExam(true);
}

function renderQ() {
  const q = exam.test.questions[exam.index];
  const sel = exam.answers[exam.index];
  const n = exam.answers.length;

  $("qNum").textContent = exam.index + 1;
  $("qText").textContent = q.text;

  $("qOptions").innerHTML = q.options.map((o, i) =>
    `<button class="opt${sel === i ? " selected" : ""}"
      data-opt="${i}">
      <b>${LETTERS[i]}</b>${esc(o)}
    </button>`
  ).join("");

  $("prevBtn").disabled = exam.index === 0;
  $("nextBtn").disabled = exam.index === n - 1;

  const answered = exam.answers.filter(a => a >= 0).length;

  $("progressBar").style.width =
    (answered / n * 100) + "%";

  $("progressText").textContent =
    `${answered} of ${n} answered`;

  [...$("navGrid").children].forEach((btn, i) => {
    btn.classList.toggle(
      "answered",
      exam.answers[i] >= 0
    );

    btn.classList.toggle(
      "current",
      i === exam.index
    );
  });
}

function answer(choice) {
  if (!exam) return;

  exam.answers[exam.index] = choice;
  renderQ();
}

function jumpTo(i) {
  if (!exam) return;
  if (i < 0 || i >= exam.answers.length) return;

  exam.index = i;
  renderQ();
}

function move(step) {
  if (exam) jumpTo(exam.index + step);
}

function submitExam(auto) {
  if (!exam) return;

  const unanswered =
    exam.answers.filter(a => a < 0).length;

  if (!auto) {
    const msg = unanswered
      ? `${unanswered} question(s) are still unanswered. Submit anyway?`
      : "Submit your examination now?";

    if (!confirm(msg)) return;
  }

  clearInterval(exam.timer);

  const { test, answers, startedAt } = exam;

  const total = test.questions.length;

  const correct = test.questions.filter(
    (q, i) => answers[i] === q.correct
  ).length;

  const wrong = total - correct - unanswered;

  const pct = correct / total * 100;

  lastResult = {
    candidate,
    test,
    answers,
    total,
    correct,
    wrong,
    unanswered,
    pct,
    pass: pct >= test.passPct,
    grade: grade(pct),
    seconds: Math.round((Date.now() - startedAt) / 1000),
    date: new Date()
  };

  exam = null;

  renderResult();
  show("result");
}

function grade(p) {
  return p >= 90 ? "A+"
    : p >= 80 ? "A"
    : p >= 70 ? "B"
    : p >= 60 ? "C"
    : p >= 50 ? "D"
    : p >= 40 ? "E"
    : "Needs Improvement";
}

/* ---------- Results and certificate ---------- */

function renderResult() {
  const r = lastResult;

  const rows = [
    ["Candidate", r.candidate.name],
    ["Candidate ID", r.candidate.id],
    ["Examination", r.test.title],
    ["Total questions", r.total],
    ["Correct answers", r.correct],
    ["Incorrect answers", r.wrong],
    ["Unanswered", r.unanswered],
    ["Obtained marks", `${r.correct} / ${r.total}`],
    ["Percentage", r.pct.toFixed(1) + "%"],
    ["Grade", r.grade],
    ["Required pass", r.test.passPct + "%"],
    ["Time taken", `${Math.floor(r.seconds / 60)} min ${r.seconds % 60} sec`],
    ["Submitted", r.date.toLocaleString()]
  ];

    $("resultStatus").innerHTML = `
    <div class="status ${r.pass ? "pass" : "fail"}">
      ${r.pass ? "PASS" : "FAIL"}
    </div>
  `;

  $("resultTable").innerHTML = rows.map(([k, v]) =>
    `<tr><th>${k}</th><td>${esc(v)}</td></tr>`
  ).join("");

  $("certBtn").hidden = !r.pass;

  $("reviewList").innerHTML =
    r.test.questions.map((q, i) => {
      const a = r.answers[i];

      const state =
        a < 0 ? "skip"
        : a === q.correct ? "ok"
        : "bad";

      return `
        <div class="card review ${state}">
          <p><b>Q${i + 1}. ${esc(q.text)}</b></p>

          <p>Your answer:
            ${a < 0
              ? "Not answered"
              : esc(LETTERS[a] + ". " + q.options[a])}
          </p>

          <p>Correct answer:
            ${esc(LETTERS[q.correct] + ". " + q.options[q.correct])}
          </p>

          ${q.explanation
            ? `<p class="exp">${esc(q.explanation)}</p>`
            : ""}
        </div>
      `;
    }).join("");
}

function showCertificate() {
  const r = lastResult;

  if (!r || !r.pass) return;

  $("certBody").innerHTML = `
    <div class="cert">
      <div class="cert-inner">
        <div class="logo">EDU<span>POINT</span></div>

        <h1>Certificate of Achievement</h1>

        <p>This certifies that</p>

        <h2>${esc(r.candidate.name)}</h2>

        <p>Candidate ID:
          <b>${esc(r.candidate.id)}</b>
        </p>

        <p>
          has passed <b>${esc(r.test.title)}</b>
          with <b>${r.pct.toFixed(1)}%</b>
          and grade <b>${esc(r.grade)}</b>.
        </p>

        <p class="date">
          Date of completion: ${r.date.toLocaleDateString()}
        </p>

        <div class="sign">
          <div>Examination Authority</div>
          <div>EDUPOINT</div>
        </div>
      </div>
    </div>
  `;

  show("certificate");
}

/* ---------- Administrator login ---------- */

$("pinForm").addEventListener("submit", e => {
  e.preventDefault();

  if ($("pin").value !== CONFIG.ADMIN_PIN)
    return fail("pinError", "Incorrect PIN. Please try again.");

  adminOk = true;
  $("pin").value = "";
  $("pinError").textContent = "";

  renderAdmin();
});

function renderAdmin() {
  if (!adminOk) return show("admin-login");

  refreshAdmin();
  switchTab(adminTab);
  show("admin");
}

function switchTab(tab) {
  adminTab = tab;

  document.querySelectorAll("[data-panel]").forEach(p => {
    p.hidden = p.dataset.panel !== tab;
  });

  document.querySelectorAll("[data-tab]").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
}

function refreshAdmin() {
  renderTests();
  renderQSelect();
  renderQuestions();
}

/* ---------- Administrator: examinations ---------- */

function renderTests() {
  $("testTable").innerHTML = db.tests.length
    ? `
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Qs</th>
            <th>Min</th>
            <th>Pass</th>
            <th>Status</th>
            <th>Management</th>
          </tr>
        </thead>

        <tbody>
          ${db.tests.map(t => `
            <tr>
              <td>${esc(t.title)}</td>
              <td>${esc(t.subject)}</td>
              <td>${t.questions.length}</td>
              <td>${t.duration}</td>
              <td>${t.passPct}%</td>

              <td>
                <span class="pill ${t.active ? "on" : ""}">
                  ${t.active ? "Active" : "Inactive"}
                </span>
              </td>

              <td class="actions">
                ${t.isPredefined
                  ? `<span class="hint">Edit in tests.js</span>`
                  : `
                    <button class="btn small ghost"
                      data-act="edit" data-id="${esc(t.id)}">
                      Edit
                    </button>

                    <button class="btn small ghost"
                      data-act="toggle" data-id="${esc(t.id)}">
                      ${t.active ? "Deactivate" : "Activate"}
                    </button>

                    <button class="btn small danger"
                      data-act="delete" data-id="${esc(t.id)}">
                      Delete
                    </button>
                  `
                }
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `
    : `<p class="empty">No examinations yet.</p>`;
}

function testAction(act, id) {
  const t = db.tests.find(x => x.id === id);

  if (!t) return;

  if (t.isPredefined) {
    alert("This is a permanent test. Edit its questions and settings in tests.js.");
    return;
  }

  if (act === "edit") {
    $("t-id").value = t.id;
    $("t-title").value = t.title;
    $("t-subject").value = t.subject;
    $("t-desc").value = t.description || "";
    $("t-dur").value = t.duration;
    $("t-pass").value = t.passPct;

    window.scrollTo(0, 0);
    return;
  }

  if (act === "toggle") {
    if (!t.active && !t.questions.length) {
      alert("Add at least one question before activating this examination.");
      return;
    }

    t.active = !t.active;
  }

  if (act === "delete") {
    if (!confirm(`Delete "${t.title}" and all of its questions?`))
      return;

    db.tests = db.tests.filter(x => x.id !== id);

    if (qTestId === id) qTestId = null;
  }

  persist();
}

function resetTestForm() {
  $("testForm").reset();

  $("t-id").value = "";
  $("t-dur").value = 10;
  $("t-pass").value = 50;
  $("testError").textContent = "";
}

$("testForm").addEventListener("submit", e => {
  e.preventDefault();

  const title = $("t-title").value.trim();
  const subject = $("t-subject").value.trim();
  const duration = Number($("t-dur").value);
  const passPct = Number($("t-pass").value);

  if (!title || !subject)
    return fail("testError", "Title and subject are required.");

  if (!Number.isInteger(duration) || duration < 1 || duration > 300)
    return fail("testError", "Duration must be a whole number from 1 to 300 minutes.");

  if ($("t-pass").value === "" || passPct < 0 || passPct > 100)
    return fail("testError", "Passing percentage must be between 0 and 100.");

  const data = {
    title,
    subject,
    description: $("t-desc").value.trim(),
    duration,
    passPct
  };

  const existing = db.tests.find(
    x => x.id === $("t-id").value
  );

  if (existing && existing.isPredefined) {
    return fail("testError", "Permanent tests must be edited in tests.js.");
  }

  let created = false;

  if (existing) {
    Object.assign(existing, data);
  } else {
    const id = uid("t");

    db.tests.push({
      id,
      ...data,
      active: false,
      questions: []
    });

    qTestId = id;
    adminTab = "questions";
    created = true;
  }

  resetTestForm();
  persist();
  switchTab(adminTab);

  if (created) {
    alert(
      "Examination created as Inactive. Add its questions in the Question Bank, then activate it."
    );
  }
});

$("testReset").addEventListener("click", resetTestForm);

/* ---------- Administrator: question bank ---------- */

function renderQSelect() {
  $("qTest").innerHTML = db.tests.map(t =>
    `<option value="${esc(t.id)}">${esc(t.title)}</option>`
  ).join("");

  if (!db.tests.some(t => t.id === qTestId)) {
    qTestId = db.tests.length ? db.tests[0].id : null;
  }

  if (qTestId) $("qTest").value = qTestId;
}

function currentTest() {
  return db.tests.find(t => t.id === qTestId);
}

function renderQuestions() {
  const t = currentTest();

  if (!t) {
    $("qList").innerHTML =
      `<p class="empty">Create an examination first.</p>`;
    return;
  }

  $("qList").innerHTML = t.questions.length
    ? t.questions.map((q, i) => `
      <div class="card qrow">
        <div>
          <b>Q${i + 1}.</b> ${esc(q.text)}
          <br>
          <small>
            Correct: ${LETTERS[q.correct]}. ${esc(q.options[q.correct])}
          </small>
        </div>

        ${t.isPredefined
          ? `<small class="hint">Edit in tests.js</small>`
          : `
            <div class="actions">
              <button class="btn small ghost"
                data-qact="edit" data-id="${esc(q.id)}">
                Edit
              </button>

              <button class="btn small danger"
                data-qact="delete" data-id="${esc(q.id)}">
                Delete
              </button>
            </div>
          `
        }
      </div>
    `).join("")
    : `<p class="empty">No questions yet for this examination.</p>`;
}

function resetQForm() {
  $("qForm").reset();
  $("q-id").value = "";
  $("qError").textContent = "";
}

$("qTest").addEventListener("change", () => {
  qTestId = $("qTest").value;
  resetQForm();
  renderQuestions();
});

$("qReset").addEventListener("click", resetQForm);

$("qForm").addEventListener("submit", e => {
  e.preventDefault();

  const t = currentTest();

  const text = $("q-text").value.trim();

  const options = [0, 1, 2, 3].map(i =>
    $("q-o" + i).value.trim()
  );

  const correct = Number($("q-correct").value);

  if (!t)
    return fail("qError", "Create and select an examination first.");

  if (t.isPredefined)
    return fail("qError", "This is a permanent test. Edit its questions in tests.js.");

  if (!text || options.some(o => !o))
    return fail("qError", "The question and all four options are required.");

  if (new Set(options.map(o => o.toLowerCase())).size < 4)
    return fail("qError", "The four options must be different.");

  const data = {
    text,
    options,
    correct,
    explanation: $("q-exp").value.trim()
  };

  const existing = t.questions.find(
    q => q.id === $("q-id").value
  );

  if (existing) {
    Object.assign(existing, data);
  } else {
    t.questions.push({
      id: uid("q"),
      ...data
    });
  }

  resetQForm();
  persist();
});

function questionAction(act, id) {
  const t = currentTest();

  const q = t && t.questions.find(x => x.id === id);

  if (!q) return;

  if (t.isPredefined) {
    alert("This is a permanent test. Edit its questions in tests.js.");
    return;
  }

  if (act === "edit") {
    $("q-id").value = q.id;
    $("q-text").value = q.text;

    q.options.forEach((o, i) => {
      $("q-o" + i).value = o;
    });
    
      $("q-correct").value = q.correct;
    $("q-exp").value = q.explanation || "";
    $("qError").textContent = "";
    $("q-text").focus();

  } else if (confirm("Delete this question?")) {

    t.questions = t.questions.filter(x => x.id !== id);

    if (!t.questions.length) t.active = false;

    persist();
  }
}

/* ---------- Backup and restore ---------- */

function backupMsg(text) {
  $("backupMsg").textContent = text;
}

function exportData() {
  const payload = {
    app: "EDUPOINT",
    version: 1,
    exportedAt: new Date().toISOString(),
    tests: db.tests
  };

  const url = URL.createObjectURL(
    new Blob(
      [JSON.stringify(payload, null, 2)],
      { type: "application/json" }
    )
  );

  const a = Object.assign(
    document.createElement("a"),
    {
      href: url,
      download: "edupoint-backup.json"
    }
  );

  a.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  backupMsg("Backup exported.");
}

function validateBackup(d) {
  if (!d || !Array.isArray(d.tests))
    return "no examinations list was found.";

  for (const t of d.tests) {
    if (
      !t ||
      typeof t.id !== "string" ||
      !t.title ||
      !t.subject ||
      !Number.isInteger(t.duration) ||
      t.duration < 1 ||
      typeof t.passPct !== "number" ||
      !Array.isArray(t.questions)
    ) {
      return "an examination has missing or invalid fields.";
    }

    for (const q of t.questions) {
      if (
        !q ||
        typeof q.text !== "string" ||
        !q.text ||
        !Array.isArray(q.options) ||
        q.options.length !== 4 ||
        q.options.some(o => typeof o !== "string" || !o) ||
        ![0, 1, 2, 3].includes(q.correct)
      ) {
        return `a question in "${t.title}" is malformed.`;
      }
    }
  }

  return null;
}

$("importFile").addEventListener("change", e => {
  const file = e.target.files[0];

  e.target.value = "";
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    let data;

    try {
      data = JSON.parse(reader.result);
    } catch (err) {
      return backupMsg("Import failed: the file is not valid JSON.");
    }

    const problem = validateBackup(data);

    if (problem)
      return backupMsg("Import rejected: " + problem);

    if (!confirm("Importing will replace ALL existing examinations and questions. Continue?")) {
      return backupMsg("Import cancelled.");
    }

    const predefined = getPredefinedTests();

    const predefinedIds = new Set(
      predefined.map(t => t.id)
    );

    const importedCustom = data.tests
      .filter(t => t && !predefinedIds.has(t.id))
      .map(t => ({
        ...t,
        description: t.description || "",
        active: Boolean(t.active) && t.questions.length > 0,
        isPredefined: false
      }));

    db = {
      tests: [...predefined, ...importedCustom]
    };

    qTestId = null;

    persist();

    backupMsg(
      `Imported ${db.tests.length} examination(s).`
    );
  };
  reader.readAsText(file);
});

function restoreStarter() {
  if (!confirm(
    "Delete all administrator-created examinations from this browser and reload permanent tests from tests.js?"
  )) return;

  db = {
    tests: getPredefinedTests()
  };

  qTestId = null;

  persist();

  backupMsg(
    "Permanent tests from tests.js restored. Local examinations removed."
  );
}
