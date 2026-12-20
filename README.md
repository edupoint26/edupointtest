# EDUPOINT

A browser-based online examination portal built with plain HTML, CSS and vanilla JavaScript. There are no frameworks, no build step, no server and no database. Because it is only static files, it can be hosted for free on GitHub Pages.

## Files

| File | Purpose |
| --- | --- |
| index.html | All screens: home, registration, dashboard, instructions, exam, result, certificate and administrator |
| style.css | Theme, responsive layout and A4 landscape print rules |
| script.js | Application logic, settings (administrator PIN and storage key) and browser storage |
| tests.js | Permanent examinations and their questions. Edit this file to publish exams to every candidate |
| README.md | This guide |

Keep the file names exactly as shown, in lower case. GitHub Pages is case-sensitive.

## Run on GitHub Pages (free, recommended)

1. Create a free account at github.com if you do not have one.
2. Click New repository. Enter a name, for example `edupoint`. Choose **Public**. A free GitHub account can only publish Pages from a public repository. Click Create repository.
3. Unzip the project folder on your computer. Then click "uploading an existing file" (or Add file, then Upload files) and drag in all five files: index.html, style.css, script.js, tests.js and README.md. The files must sit at the top level of the repository, not inside a folder. Click Commit changes.
4. Open Settings, then Pages. Under Build and deployment, set Source to "Deploy from a branch". Choose the branch main and the folder / (root). Click Save.
5. Wait one to two minutes and refresh the Pages page. The site address appears at the top in this form: https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/

If a change does not show up straight away, wait a few minutes and hard-refresh the page (Ctrl+F5 on Windows, Cmd+Shift+R on Mac).

## Run on your own computer (optional)

Unzip the folder and double-click index.html. It opens in any modern browser (Chrome, Edge, Firefox or Safari). Nothing needs to be installed.

## Candidate workflow

1. Click Get Started on the home page.
2. Complete the registration form: full name, age (14 to 30), educational qualification, state and district. A candidate ID such as EDU-2026-123456 is generated.
3. On your dashboard, click View Instructions for an active examination.
4. Read the rules and click Start Examination. The timer starts only at this point.
5. Answer each question by clicking one of the four options. Move with Previous, Next or the question navigator. Answers are kept while you move.
6. Click Submit Examination. If questions are unanswered, you are asked to confirm. If the timer reaches zero, the exam is submitted automatically.
7. Review your result and the answer review. If you passed, open the certificate and click Print Certificate / Save as PDF. The page is set to A4 landscape automatically, so in the print dialog choose Save as PDF as the destination.

## Administrator workflow

1. Click Administrator Login and enter the PIN. The default PIN is 9879. Change it as described below.
2. Tests tab: create an examination with a title, subject, description, duration in minutes and passing percentage. You can edit, activate, deactivate or delete examinations you created. Permanent examinations from tests.js are marked "Edit in tests.js" and can only be changed in that file. An examination must have at least one question before it can be activated.
3. Question Bank tab: choose an examination, then add, edit or delete its questions. Each question has four options, one correct answer and an optional explanation.
4. Backup tab: export all examinations and questions as a JSON file, import a previously exported file (it is validated and you confirm before any data is replaced), or click Reset to permanent exams to delete every examination created in this browser and keep the permanent ones.

## Where exams are stored (read this before you publish)

Examinations you create in the Administrator area are saved only in the browser's Local Storage, on that one device and in that one browser. Candidates on other computers, phones or browsers will not see them, and Local Storage does not sync between devices.

To publish an examination to every candidate on the GitHub site, add it to tests.js and upload the file to GitHub:

1. On GitHub, open tests.js, click the pencil icon to edit it, paste the new examination, then click Commit changes. You can also use Add file, then Upload files, to replace the whole file.
2. Wait a few minutes for GitHub Pages to update.

Use Backup, then Export JSON, to keep a copy of your administrator data or to move it to another browser on your own computer.

## Adding a permanent examination to tests.js

Open tests.js. Scroll to the end of the list, which closes with a line that reads ];. The line just above it is the closing brace } of the last examination. Add a comma after that brace, then paste the block below on the line after it, so the list still ends with ];. Example:

    {
      id: "t-physics-1",
      title: "Physics Basics",
      subject: "Physics",
      description: "A short physics examination.",
      duration: 10,
      passPct: 60,
      active: true,
      questions: [
        {
          id: "phy-1-q1",
          text: "What is the SI unit of force?",
          options: ["Joule", "Newton", "Watt", "Pascal"],
          correct: 1,
          explanation: "Force is measured in newtons."
        }
      ]
    },

Rules to follow:

- Every id must be different from every other id in tests.js, for examinations and for questions.
- correct is the position of the right option: 0 = A, 1 = B, 2 = C, 3 = D.
- Each question needs exactly four options, and none may be empty.
- active: true shows the examination to candidates. active: false hides it.
- Keep straight quote marks (") and commas exactly as shown.

## Changing the administrator PIN

Open script.js. Near the top of the file, in the CONFIG block, find the line that starts with ADMIN_PIN and change the number inside the quotes:

    const CONFIG = {
      ADMIN_PIN: "9879",              // change this value
      STORAGE_KEY: "edupoint_data_v1"
    };

Commit the change on GitHub in the same way as any other file.

## Data storage

- Administrator data (examinations, durations, passing percentages, active status, questions, options, correct answers and explanations) is saved in the browser's Local Storage under the key edupoint_data_v1. It stays after refreshing or reopening the browser on the same device and browser profile.
- Permanent examinations in tests.js are always loaded from the file.
- Candidate registrations and exam attempts exist only in the candidate's own browser tab. Refreshing the page during an exam ends that attempt, and the candidate must register again. This is a deliberate limitation of this version.
- Results are shown on the candidate's screen only. The administrator cannot view candidates' scores, because nothing is sent to any server.

## Security and limitations

This is an educational, client-side project. It is suitable for demonstration, practice and self-assessment. It is not suitable for high-stakes examinations.

- The repository is public, so anyone can read script.js (including the administrator PIN) and tests.js (including the correct answers). A candidate who opens the page source can find the answers.
- The administrator PIN is checked in the browser. A client-side PIN is not secure authentication.
- Local Storage can be inspected and changed by anyone using the browser's developer tools.
- Candidate identity and results are not verified and are not sent to any server.

Features such as shared results, verified candidates and answers that stay secret need a backend with a database and real authentication. The code keeps data handling (loadDb, persist and validateBackup) separate from the screens, so a backend can be added later.

## Troubleshooting

- Page shows a 404 error on GitHub: check that the repository is public, that Pages is set to deploy from the main branch at the root, and that the files sit at the top level of the repository with lower-case names.
- No examinations are listed: check that tests.js uploaded correctly and that its name is exactly tests.js, and that at least one examination is active.
- A change does not appear: wait a few minutes, then hard-refresh the page.
