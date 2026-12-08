const PREVIEW_STORAGE_KEY = "sih26075_firebase_preview_v1";

let useFirebase = false;
let auth = null;
let db = null;
let pendingRegistrationProfile = null;

function createSeedDataset() {
  return {
    users: [
      {
        uid: "demo-emp-1",
        name: "Aarav Sharma",
        email: "aarav@org.com",
        department: "Engineering",
        role: "Employee"
      },
      {
        uid: "demo-trn-1",
        name: "Priya Nair",
        email: "priya@org.com",
        department: "Cloud & DevOps",
        role: "Trainer"
      },
      {
        uid: "demo-adm-1",
        name: "Rohan Verma",
        email: "rohan@org.com",
        department: "Cybersecurity",
        role: "Admin"
      }
    ],
    courses: [
      {
        courseId: "CRS-101",
        title: "Cloud Architecture & DevOps Essentials",
        category: "Technical",
        durationHours: 6,
        trainerName: "Priya Nair",
        description: "Learn CI/CD pipelines, containerization basics, and scalable cloud deployment practices.",
        modules: [
          {
            title: "1. Introduction to Cloud-Native Systems",
            summary: "Covers stateless services, horizontal scaling, and 12-factor app principles."
          },
          {
            title: "2. Containers & Microservices Overview",
            summary: "Understand Docker images, container isolation, and service boundaries."
          },
          {
            title: "3. Automated CI/CD Pipelines & Monitoring",
            summary: "Build automated test/deploy workflows with health checks and observability."
          }
        ],
        quiz: [
          {
            question: "What is the primary goal of a CI/CD pipeline?",
            options: [
              "Manual server provisioning",
              "Automating build, test, and deployment",
              "Disabling version control"
            ],
            answerIndex: 1
          },
          {
            question: "Which tool is commonly used to package an app and its dependencies?",
            options: ["Docker", "Notepad", "Spreadsheet"],
            answerIndex: 0
          },
          {
            question: "Why is automated monitoring critical in production?",
            options: [
              "To detect latency and failures early",
              "To increase manual restarts",
              "To delete audit logs"
            ],
            answerIndex: 0
          },
          {
            question: "Which 12-factor practice allows cloud containers to scale horizontally?",
            options: [
              "Storing session state on local disk",
              "Keeping services stateless and externalizing state",
              "Hardcoding server IP addresses"
            ],
            answerIndex: 1
          }
        ]
      },
      {
        courseId: "CRS-102",
        title: "Enterprise Cybersecurity & Data Privacy",
        category: "Compliance",
        durationHours: 3,
        trainerName: "Rohan Verma",
        description: "Mandatory security awareness covering phishing defense, RBAC, and organizational data compliance.",
        modules: [
          {
            title: "1. Threat Landscape & Phishing Prevention",
            summary: "Identify social engineering, malicious attachments, and credential harvesting."
          },
          {
            title: "2. Role-Based Access Control (RBAC)",
            summary: "Enforce least-privilege access across Employee, Trainer, and Admin accounts."
          },
          {
            title: "3. Incident Reporting & Compliance Standards",
            summary: "Follow escalation procedures and audit-log retention rules."
          }
        ],
        quiz: [
          {
            question: "What does the principle of least privilege ensure?",
            options: [
              "Everyone gets admin rights",
              "Users only get access required for their role",
              "Passwords are shared over email"
            ],
            answerIndex: 1
          },
          {
            question: "What should you do upon receiving a suspicious credential-reset link?",
            options: [
              "Click and enter your password",
              "Report it to the security team immediately",
              "Forward it to all colleagues"
            ],
            answerIndex: 1
          },
          {
            question: "Which protocol secures data in transit on web portals?",
            options: ["HTTPS / TLS", "Plain HTTP", "Telnet"],
            answerIndex: 0
          },
          {
            question: "How should API secrets and database credentials be stored?",
            options: [
              "Committed directly in public Git repos",
              "In a secure environment vault with rotation",
              "Shared in team chat channels"
            ],
            answerIndex: 1
          }
        ]
      },
      {
        courseId: "CRS-103",
        title: "New Employee Onboarding & Culture",
        category: "Onboarding",
        durationHours: 2,
        trainerName: "Meera Krishnan",
        description: "Complete guide to organizational workflows, internal tools, communication norms, and mentorship.",
        modules: [
          {
            title: "1. Organization Mission & Team Structure",
            summary: "Overview of departments, engineering squads, and leadership cadence."
          },
          {
            title: "2. Internal Tools & Knowledge Hub Guide",
            summary: "How to search documentation, share troubleshooting tips, and log feedback."
          },
          {
            title: "3. First 30-60-90 Day Milestone Plan",
            summary: "Set clear onboarding goals with your assigned mentor."
          }
        ],
        quiz: [
          {
            question: "Where should internal guides and troubleshooting notes be published?",
            options: [
              "Personal desktop folders",
              "The Centralized Knowledge Hub",
              "Deleted after onboarding"
            ],
            answerIndex: 1
          },
          {
            question: "Who helps new hires navigate team workflows during onboarding?",
            options: ["Assigned Mentor / Trainer", "External vendors", "No one"],
            answerIndex: 0
          },
          {
            question: "What is the benefit of a 30-60-90 day plan?",
            options: [
              "Clear onboarding milestones and expectations",
              "Avoiding team meetings",
              "Skipping training modules"
            ],
            answerIndex: 0
          },
          {
            question: "What should a new employee do after completing an onboarding module?",
            options: [
              "Take the skill assessment and record personal notes",
              "Skip verification completely",
              "Delete their portal profile"
            ],
            answerIndex: 0
          }
        ]
      },
      {
        courseId: "CRS-104",
        title: "Effective Technical Communication & Leadership",
        category: "SoftSkills",
        durationHours: 4,
        trainerName: "Ananya Rao",
        description: "Strengthen cross-team collaboration, structured documentation, and stakeholder presentations.",
        modules: [
          {
            title: "1. Structured Technical Writing",
            summary: "Write crisp RFCs, runbooks, and architecture decision records."
          },
          {
            title: "2. Active Listening & Peer Feedback",
            summary: "Conduct respectful code reviews and constructive 1-on-1 feedback."
          },
          {
            title: "3. Leading Cross-Functional Meetings",
            summary: "Run focused meetings with agendas, action items, and clear owners."
          }
        ],
        quiz: [
          {
            question: "What makes technical documentation effective across teams?",
            options: [
              "Clear structure, examples, and concise steps",
              "Undefined acronyms",
              "Unformatted walls of text"
            ],
            answerIndex: 0
          },
          {
            question: "What is key to constructive peer feedback?",
            options: [
              "Focus on specific behaviors and actionable improvements",
              "Personal criticism",
              "Avoiding follow-up"
            ],
            answerIndex: 0
          },
          {
            question: "Before a stakeholder meeting, what should be shared?",
            options: [
              "A clear agenda and objectives",
              "Nothing until after the call",
              "Unrelated files"
            ],
            answerIndex: 0
          },
          {
            question: "Why document architecture decisions (ADRs)?",
            options: [
              "So future team members understand the reasoning and trade-offs",
              "To slow down deployments",
              "To hide project requirements"
            ],
            answerIndex: 0
          }
        ]
      },
      {
        courseId: "CRS-105",
        title: "Full-Stack Web Engineering & REST API Design",
        category: "Technical",
        durationHours: 8,
        trainerName: "Karthik Hegde",
        description: "Design clean RESTful APIs, relational/NoSQL schemas, and responsive frontend applications.",
        modules: [
          {
            title: "1. REST API Standards & Status Codes",
            summary: "Resource naming, idempotency, and standard HTTP status codes (200, 201, 400, 403, 404)."
          },
          {
            title: "2. Database Modeling & Indexing",
            summary: "Structure Firestore collections/documents and composite indexes for fast queries."
          },
          {
            title: "3. Frontend State & Error Handling",
            summary: "Handle loading states, input validation, and clear user feedback."
          }
        ],
        quiz: [
          {
            question: "Which HTTP status code indicates a new resource was created?",
            options: ["201 Created", "404 Not Found", "500 Internal Server Error"],
            answerIndex: 0
          },
          {
            question: "Why add database indexes on frequently queried fields?",
            options: [
              "To speed up read queries",
              "To delete documents automatically",
              "To disable authentication"
            ],
            answerIndex: 0
          },
          {
            question: "Which HTTP status code represents an unauthorized or forbidden request?",
            options: ["200 OK", "401 / 403", "301 Moved"],
            answerIndex: 1
          },
          {
            question: "How should frontend forms handle invalid user submissions?",
            options: [
              "Show clear validation feedback without losing entered data",
              "Crash silently",
              "Reload the whole browser immediately"
            ],
            answerIndex: 0
          }
        ]
      },
      {
        courseId: "CRS-106",
        title: "Applied AI & Prompt Engineering for Teams",
        category: "Technical",
        durationHours: 5,
        trainerName: "Priya Nair",
        description: "Practical patterns for using LLMs safely in engineering, documentation, and internal workflows.",
        modules: [
          {
            title: "1. Foundations of Large Language Models",
            summary: "Tokens, context windows, temperature, and model limitations."
          },
          {
            title: "2. Structured Prompting & Verification",
            summary: "Use clear constraints, few-shot examples, and human-in-the-loop review."
          },
          {
            title: "3. Responsible AI & Data Privacy",
            summary: "Never paste confidential customer PII or secrets into unapproved tools."
          }
        ],
        quiz: [
          {
            question: "What improves consistency when prompting an AI model?",
            options: [
              "Providing clear format rules and concrete examples",
              "Leaving instructions ambiguous",
              "Omitting acceptance criteria"
            ],
            answerIndex: 0
          },
          {
            question: "What should NEVER be pasted into external AI tools?",
            options: [
              "Public documentation",
              "Production API keys and customer PII",
              "Generic coding questions"
            ],
            answerIndex: 1
          },
          {
            question: "Why is human verification required on AI-generated code?",
            options: [
              "To catch subtle bugs, security flaws, or hallucinated APIs",
              "Because compilers refuse AI text",
              "To remove unit tests"
            ],
            answerIndex: 0
          },
          {
            question: "What does a model's context window determine?",
            options: [
              "Maximum tokens of input and output the model can process together",
              "Monitor screen resolution",
              "Database backup frequency"
            ],
            answerIndex: 0
          }
        ]
      },
      {
        courseId: "CRS-107",
        title: "Agile Delivery & Sprint Collaboration",
        category: "SoftSkills",
        durationHours: 3,
        trainerName: "Meera Krishnan",
        description: "Master sprint planning, user story estimation, daily standups, and team retrospectives.",
        modules: [
          {
            title: "1. Agile Principles & Scrum Ceremonies",
            summary: "Understand sprint planning, daily syncs, sprint reviews, and retrospectives."
          },
          {
            title: "2. Writing Clear User Stories",
            summary: "Define user role, goal, value, and testable acceptance criteria."
          },
          {
            title: "3. Continuous Improvement via Retrospectives",
            summary: "Turn team bottlenecks into concrete action items with owners."
          }
        ],
        quiz: [
          {
            question: "What is the main purpose of a sprint retrospective?",
            options: [
              "Identify process improvements for the next sprint",
              "Assign blame for missed deadlines",
              "Skip backlog refinement"
            ],
            answerIndex: 0
          },
          {
            question: "What makes a user story ready for development?",
            options: [
              "Clear role, goal, and acceptance criteria",
              "A single vague sentence",
              "No testing criteria"
            ],
            answerIndex: 0
          },
          {
            question: "How long should a typical daily standup last?",
            options: ["15 minutes", "2 hours", "Half a workday"],
            answerIndex: 0
          },
          {
            question: "Who prioritizes the product backlog?",
            options: ["Product Owner", "External auditor", "Build server"],
            answerIndex: 0
          }
        ]
      },
      {
        courseId: "CRS-108",
        title: "Workplace Ethics, Safety & Inclusive Culture",
        category: "Compliance",
        durationHours: 2,
        trainerName: "Ananya Rao",
        description: "Essential organizational guidelines on workplace conduct, psychological safety, and ethical decision-making.",
        modules: [
          {
            title: "1. Code of Conduct & Integrity",
            summary: "Handling conflicts of interest, transparency, and fair vendor practices."
          },
          {
            title: "2. Building Inclusive & Respectful Teams",
            summary: "Foster psychological safety and respectful cross-cultural collaboration."
          },
          {
            title: "3. Escalation Channels & Whistleblower Protection",
            summary: "Safe, confidential mechanisms to report policy violations."
          }
        ],
        quiz: [
          {
            question: "What should an employee do when facing a potential conflict of interest?",
            options: [
              "Disclose it promptly to HR or Compliance",
              "Hide it from management",
              "Ignore company policy"
            ],
            answerIndex: 0
          },
          {
            question: "What defines psychological safety in a team?",
            options: [
              "Team members feel safe speaking up with ideas, questions, or concerns",
              "Nobody is allowed to ask questions",
              "Mistakes are punished publicly"
            ],
            answerIndex: 0
          },
          {
            question: "Are confidential ethics reports protected against retaliation?",
            options: [
              "Yes, organizational policy strictly prohibits retaliation",
              "No, protections only apply to executives",
              "Only on weekends"
            ],
            answerIndex: 0
          },
          {
            question: "When witnessing harassment or unsafe behavior, what is the right action?",
            options: [
              "Report through official HR/Ethics escalation channels",
              "Spread rumors",
              "Delete documentation"
            ],
            answerIndex: 0
          }
        ]
      }
    ],
    moduleNotes: [
      {
        noteId: "NOTE-1",
        courseId: "CRS-101",
        moduleIdx: 0,
        visibility: "public",
        ownerUid: "demo-trn-1",
        authorName: "Priya Nair",
        authorRole: "Trainer",
        text: "Key Takeaway: Keep application state outside containers (in Firestore/Redis) so instances scale cleanly.",
        createdAt: "2026-12-03"
      },
      {
        noteId: "NOTE-2",
        courseId: "CRS-101",
        moduleIdx: 0,
        visibility: "private",
        ownerUid: "demo-emp-1",
        authorName: "Aarav Sharma",
        authorRole: "Employee",
        text: "My study reminder: Review 12-factor config & environment variables before taking the quiz.",
        createdAt: "2026-12-04"
      },
      {
        noteId: "NOTE-3",
        courseId: "CRS-102",
        moduleIdx: 1,
        visibility: "public",
        ownerUid: "demo-adm-1",
        authorName: "Rohan Verma",
        authorRole: "Admin",
        text: "Org Policy: All production Firestore collections must enforce role checks in firestore.rules.",
        createdAt: "2026-12-05"
      },
      {
        noteId: "NOTE-4",
        courseId: "CRS-105",
        moduleIdx: 0,
        visibility: "public",
        ownerUid: "demo-trn-1",
        authorName: "Priya Nair",
        authorRole: "Trainer",
        text: "API Tip: Always return consistent JSON error payloads ({ code, message }) for 4xx/5xx responses.",
        createdAt: "2026-12-06"
      },
      {
        noteId: "NOTE-5",
        courseId: "CRS-106",
        moduleIdx: 2,
        visibility: "public",
        ownerUid: "demo-adm-1",
        authorName: "Rohan Verma",
        authorRole: "Admin",
        text: "Compliance Reminder: Redact customer names, tokens, and internal URLs before using external AI tools.",
        createdAt: "2026-12-07"
      }
    ],
    enrollments: [
      {
        enrollmentId: "ENR-1001",
        userId: "demo-emp-1",
        courseId: "CRS-103",
        completedModules: [0, 1, 2],
        progressPercent: 100,
        status: "Completed",
        enrollDate: "2026-12-01"
      },
      {
        enrollmentId: "ENR-1002",
        userId: "demo-emp-1",
        courseId: "CRS-101",
        completedModules: [0],
        progressPercent: 33,
        status: "InProgress",
        enrollDate: "2026-12-04"
      }
    ],
    certificates: [
      {
        certificateId: "CERT-SIH-8821",
        userId: "demo-emp-1",
        userName: "Aarav Sharma",
        department: "Engineering",
        courseId: "CRS-103",
        courseTitle: "New Employee Onboarding & Culture",
        scorePercent: 100,
        issueDate: "2026-12-02"
      }
    ],
    knowledgePosts: [
      {
        postId: "KP-201",
        authorUid: "demo-trn-1",
        authorName: "Priya Nair",
        authorDept: "Cloud & DevOps",
        title: "Zero-Downtime Deployment Checklist for Microservices",
        content: "Always run database migrations backward-compatibly before rolling out new container pods, enable readiness probes, and monitor error budgets for 15 minutes post-deploy.",
        tags: ["DevOps", "Cloud", "Best Practices"],
        upvotes: 14,
        createdAt: "2026-12-03"
      },
      {
        postId: "KP-202",
        authorUid: "demo-adm-1",
        authorName: "Rohan Verma",
        authorDept: "Cybersecurity",
        title: "How to Audit API Tokens and Rotate Secrets Safely",
        content: "Never commit API keys to Git repositories. Store secrets in an encrypted vault, set 90-day rotation policies, and enforce scoped read/write permissions.",
        tags: ["Security", "Compliance", "API"],
        upvotes: 11,
        createdAt: "2026-12-05"
      },
      {
        postId: "KP-203",
        authorUid: "demo-emp-1",
        authorName: "Aarav Sharma",
        authorDept: "Engineering",
        title: "Quick Onboarding Setup Guide for Local Dev Environments",
        content: "Use the standardized environment setup script, configure Git commit hooks, and run the smoke test suite before picking up your first sprint ticket.",
        tags: ["Onboarding", "Engineering"],
        upvotes: 8,
        createdAt: "2026-12-06"
      }
    ]
  };
}

let previewDb = loadPreviewDb();

function loadPreviewDb() {
  try {
    const raw = localStorage.getItem(PREVIEW_STORAGE_KEY);
    if (!raw) return createSeedDataset();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.courses)) return createSeedDataset();
    return parsed;
  } catch {
    return createSeedDataset();
  }
}

function savePreviewDb() {
  localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(previewDb));
}

const state = {
  isAuthenticated: false,
  activeSection: "overview",
  currentUser: null,
  selectedCategory: "All",
  activeCourseId: null,
  lastQuizResult: null,
  users: [],
  courses: [],
  moduleNotes: [],
  enrollments: [],
  certificates: [],
  knowledgePosts: []
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let toastTimer = null;
function showToast(message, type = "info") {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.className = `toast ${type === "success" ? "success" : type === "error" ? "error" : ""}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add("hidden");
  }, 3200);
}

function initFirebaseBackend() {
  const statusBanner = document.getElementById("backendStatusBanner");
  const demoBox = document.getElementById("demoQuickLogin");
  const modeLabel = document.getElementById("backendModeLabel");

  if (typeof firebase !== "undefined" && window.isFirebaseConfigured && window.isFirebaseConfigured()) {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(window.FIREBASE_CONFIG);
      }
      auth = firebase.auth();
      db = firebase.firestore();
      useFirebase = true;

      statusBanner.textContent = "Connected to Firebase Auth & Cloud Firestore";
      statusBanner.className = "status-banner live";
      demoBox.classList.add("hidden");
      modeLabel.textContent = "SIH26075 • Firebase Auth + Firestore";

      auth.onAuthStateChanged(async (fbUser) => {
        if (fbUser) {
          await handleAuthenticatedFirebaseUser(fbUser);
        } else {
          state.isAuthenticated = false;
          state.currentUser = null;
          renderAll();
        }
      });
      return;
    } catch (err) {
      console.error("Firebase init failed:", err);
    }
  }

  useFirebase = false;
  statusBanner.textContent = "Firebase config pending — using Local Backend Preview (edit firebase-config.js to connect live Firebase)";
  statusBanner.className = "status-banner demo";
  demoBox.classList.remove("hidden");
  modeLabel.textContent = "SIH26075 • Role-Based Backend (Local Preview)";
  renderAll();
}

async function handleAuthenticatedFirebaseUser(fbUser) {
  try {
    const userRef = db.collection("users").doc(fbUser.uid);
    let snap = await userRef.get();

    if (!snap.exists) {
      const profileToSave =
        pendingRegistrationProfile && pendingRegistrationProfile.email === fbUser.email.toLowerCase()
          ? {
              uid: fbUser.uid,
              ...pendingRegistrationProfile,
              createdAt: new Date().toISOString().slice(0, 10)
            }
          : {
              uid: fbUser.uid,
              name: fbUser.displayName || fbUser.email.split("@")[0],
              email: fbUser.email,
              department: "Engineering",
              role: "Employee",
              createdAt: new Date().toISOString().slice(0, 10)
            };
      pendingRegistrationProfile = null;
      await userRef.set(profileToSave);
      state.currentUser = profileToSave;
    } else {
      pendingRegistrationProfile = null;
      state.currentUser = { uid: fbUser.uid, ...snap.data() };
    }

    state.isAuthenticated = true;
    await syncDataFromBackend();
    renderAll();
  } catch (err) {
    showToast("Error loading Firebase profile: " + err.message, "error");
  }
}

async function syncDataFromBackend() {
  if (!state.currentUser) return;

  if (!useFirebase) {
    state.users = previewDb.users;
    state.courses = previewDb.courses;
    state.enrollments = previewDb.enrollments;
    state.certificates = previewDb.certificates;
    state.knowledgePosts = previewDb.knowledgePosts;
    state.moduleNotes = previewDb.moduleNotes.filter(
      (n) => n.visibility === "public" || n.ownerUid === state.currentUser.uid
    );
    return;
  }

  const uid = state.currentUser.uid;
  const role = state.currentUser.role;
  const isPrivileged = role === "Trainer" || role === "Admin";

  // 1. Courses
  let coursesSnap = await db.collection("courses").get();
  if (coursesSnap.size < 8 && isPrivileged) {
    await seedFirestoreDefaults();
    coursesSnap = await db.collection("courses").get();
  }
  state.courses = coursesSnap.docs.map((d) => ({ courseId: d.id, ...d.data() }));

  // 2. Module Notes: fetch public notes + current user's private notes separately (matches Security Rules)
  const [pubNotesSnap, privNotesSnap] = await Promise.all([
    db.collection("moduleNotes").where("visibility", "==", "public").get(),
    db.collection("moduleNotes").where("visibility", "==", "private").where("ownerUid", "==", uid).get()
  ]);
  const noteMap = new Map();
  pubNotesSnap.docs.forEach((d) => noteMap.set(d.id, { noteId: d.id, ...d.data() }));
  privNotesSnap.docs.forEach((d) => noteMap.set(d.id, { noteId: d.id, ...d.data() }));
  state.moduleNotes = Array.from(noteMap.values());

  // 3. Enrollments & Certificates
  const enrQuery = isPrivileged
    ? db.collection("enrollments").get()
    : db.collection("enrollments").where("userId", "==", uid).get();
  const certQuery = isPrivileged
    ? db.collection("certificates").get()
    : db.collection("certificates").where("userId", "==", uid).get();
  const postsQuery = db.collection("knowledgePosts").get();

  const [enrSnap, certSnap, postSnap] = await Promise.all([enrQuery, certQuery, postsQuery]);
  state.enrollments = enrSnap.docs.map((d) => ({ enrollmentId: d.id, ...d.data() }));
  state.certificates = certSnap.docs.map((d) => ({ certificateId: d.id, ...d.data() }));
  state.knowledgePosts = postSnap.docs.map((d) => ({ postId: d.id, ...d.data() }));

  // 4. Users list (Admin only)
  if (role === "Admin") {
    const usersSnap = await db.collection("users").get();
    state.users = usersSnap.docs.map((d) => ({ uid: d.id, ...d.data() }));
  } else {
    state.users = [state.currentUser];
  }
}

async function seedFirestoreDefaults() {
  const seed = createSeedDataset();
  const batch = db.batch();
  seed.courses.forEach((c) => {
    const ref = db.collection("courses").doc(c.courseId);
    batch.set(ref, c, { merge: true });
  });
  seed.knowledgePosts.forEach((p) => {
    const ref = db.collection("knowledgePosts").doc(p.postId);
    batch.set(ref, { ...p, authorUid: state.currentUser.uid }, { merge: true });
  });
  seed.moduleNotes
    .filter((n) => n.visibility === "public")
    .forEach((n) => {
      const ref = db.collection("moduleNotes").doc(n.noteId);
      batch.set(ref, { ...n, ownerUid: state.currentUser.uid }, { merge: true });
    });
  await batch.commit();
}

function switchAuthTab(tab) {
  const isSignIn = tab === "signin";
  document.getElementById("tabBtnSignIn").classList.toggle("active", isSignIn);
  document.getElementById("tabBtnRegister").classList.toggle("active", !isSignIn);
  document.getElementById("loginForm").classList.toggle("hidden", !isSignIn);
  document.getElementById("registerForm").classList.toggle("hidden", isSignIn);
  document.getElementById("loginErrorBox").classList.add("hidden");
  document.getElementById("registerErrorBox").classList.add("hidden");
}

async function handleFirebaseLogin(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const errBox = document.getElementById("loginErrorBox");
  errBox.classList.add("hidden");

  if (!useFirebase) {
    const matched = previewDb.users.find((u) => u.email.toLowerCase() === email);
    if (!matched) {
      errBox.textContent = "Account not found in local preview. Register a new account or click a Demo role button below.";
      errBox.classList.remove("hidden");
      return;
    }
    state.currentUser = matched;
    state.isAuthenticated = true;
    state.activeSection = "overview";
    await syncDataFromBackend();
    renderAll();
    showToast(`Signed in as ${matched.name} (${matched.role})`, "success");
    return;
  }

  try {
    await auth.signInWithEmailAndPassword(email, password);
    state.activeSection = "overview";
    showToast("Signed in with Firebase!", "success");
  } catch (err) {
    errBox.textContent = err.message;
    errBox.classList.remove("hidden");
  }
}

async function handleFirebaseRegister(event) {
  event.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;
  const department = document.getElementById("regDept").value;
  const role = document.getElementById("regRole").value;
  const errBox = document.getElementById("registerErrorBox");
  errBox.classList.add("hidden");

  if (!useFirebase) {
    if (previewDb.users.some((u) => u.email.toLowerCase() === email)) {
      errBox.textContent = "Email already exists in local preview.";
      errBox.classList.remove("hidden");
      return;
    }
    const newUser = {
      uid: "usr-" + Date.now(),
      name,
      email,
      department,
      role
    };
    previewDb.users.push(newUser);
    savePreviewDb();
    state.currentUser = newUser;
    state.isAuthenticated = true;
    state.activeSection = "overview";
    await syncDataFromBackend();
    renderAll();
    showToast(`Registered ${name} as ${role}!`, "success");
    return;
  }

  try {
    pendingRegistrationProfile = { name, email, department, role };
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    const profile = {
      uid: cred.user.uid,
      name,
      email,
      department,
      role,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    await db.collection("users").doc(cred.user.uid).set(profile, { merge: true });
    pendingRegistrationProfile = null;
    state.currentUser = profile;
    state.isAuthenticated = true;
    state.activeSection = "overview";
    await syncDataFromBackend();
    renderAll();
    showToast(`Account created (${role})!`, "success");
  } catch (err) {
    pendingRegistrationProfile = null;
    errBox.textContent = err.message;
    errBox.classList.remove("hidden");
  }
}

async function demoQuickSignIn(role) {
  const user = previewDb.users.find((u) => u.role === role) || previewDb.users[0];
  state.currentUser = user;
  state.isAuthenticated = true;
  state.activeSection = "overview";
  await syncDataFromBackend();
  renderAll();
  showToast(`Signed in as ${user.name} (${user.role})`, "success");
}

async function handleLogout() {
  if (useFirebase && auth) {
    await auth.signOut();
  }
  state.isAuthenticated = false;
  state.currentUser = null;
  state.activeCourseId = null;
  state.lastQuizResult = null;
  toggleCreateCourseModal(false);
  renderAll();
  showToast("Logged out successfully.");
}

function switchSection(sectionName) {
  state.activeSection = sectionName;
  renderActiveSection();
  renderAll();
  window.scrollTo({ top: 0 });
}

function renderActiveSection() {
  document.querySelectorAll(".portal-section").forEach((sec) => sec.classList.remove("active"));
  const target = document.getElementById(`sec-${state.activeSection}`);
  if (target) target.classList.add("active");

  const navSection = state.activeSection === "player" ? "courses" : state.activeSection;
  document.querySelectorAll("#portalNav .nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === navSection);
  });
}

function setCourseCategory(category, btnEl) {
  state.selectedCategory = category;
  document.querySelectorAll("#courseCategoryPills .pill").forEach((p) => p.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderCourses();
}

function addModuleBuilderRow(titleVal = "", summaryVal = "") {
  const list = document.getElementById("moduleBuilderList");
  if (!list) return;
  const idx = list.children.length + 1;
  const row = document.createElement("div");
  row.className = "builder-row";
  row.innerHTML = `
    <input type="text" class="mod-title-inp" placeholder="Module ${idx} title" value="${escapeHtml(titleVal)}" required />
    <input type="text" class="mod-sum-inp" placeholder="Module ${idx} summary / key topic" value="${escapeHtml(summaryVal)}" required />
    <button type="button" class="btn btn-outline btn-xs" onclick="removeModuleBuilderRow(this)">&times;</button>
  `;
  list.appendChild(row);
}

function removeModuleBuilderRow(btn) {
  const list = document.getElementById("moduleBuilderList");
  if (!list || list.children.length <= 1) {
    showToast("A course must have at least 1 module.", "error");
    return;
  }
  btn.closest(".builder-row").remove();
}

function toggleCreateCourseModal(open) {
  const modal = document.getElementById("createCourseModal");
  modal.classList.toggle("hidden", !open);
  if (open) {
    const list = document.getElementById("moduleBuilderList");
    if (list && list.children.length === 0) {
      addModuleBuilderRow("1. Core Concepts & Overview", "Introduction, terminology, and goals.");
      addModuleBuilderRow("2. Hands-On Practice & Guidelines", "Practical workflows and real examples.");
    }
  }
}

async function handleCreateCourse(event) {
  event.preventDefault();
  if (!state.currentUser || !["Trainer", "Admin"].includes(state.currentUser.role)) {
    showToast("Only Trainers and Admins can create courses.", "error");
    return;
  }

  const title = document.getElementById("newCourseTitle").value.trim();
  const category = document.getElementById("newCourseCategory").value;
  const durationHours = parseInt(document.getElementById("newCourseDuration").value, 10) || 4;
  const description = document.getElementById("newCourseDesc").value.trim();
  if (!title || !description) return;

  const moduleRows = Array.from(document.querySelectorAll("#moduleBuilderList .builder-row"));
  const modules = moduleRows
    .map((r, i) => {
      const mTitle = r.querySelector(".mod-title-inp").value.trim();
      const mSummary = r.querySelector(".mod-sum-inp").value.trim();
      return {
        title: mTitle || `Module ${i + 1}`,
        summary: mSummary || "Training module details."
      };
    })
    .filter((m) => m.title);

  const qText = document.getElementById("newCourseQuizQ").value.trim();
  const opt0 = document.getElementById("newCourseQuizOpt0").value.trim();
  const opt1 = document.getElementById("newCourseQuizOpt1").value.trim();
  const opt2 = document.getElementById("newCourseQuizOpt2").value.trim();

  const quiz = [
    {
      question: qText || `What is the main focus of "${title}"?`,
      options: [
        opt0 || "Applying structured skills and best practices",
        opt1 || "Ignoring team workflows",
        opt2 || "Skipping verification"
      ],
      answerIndex: 0
    }
  ];

  const courseId = "CRS-" + Math.floor(200 + Math.random() * 799);
  const newCourse = {
    courseId,
    title,
    category,
    durationHours,
    trainerName: state.currentUser.name,
    trainerUid: state.currentUser.uid,
    description,
    modules,
    quiz
  };

  if (useFirebase) {
    await db.collection("courses").doc(courseId).set(newCourse);
    await syncDataFromBackend();
  } else {
    previewDb.courses.unshift(newCourse);
    savePreviewDb();
    await syncDataFromBackend();
  }

  toggleCreateCourseModal(false);
  event.target.reset();
  const list = document.getElementById("moduleBuilderList");
  if (list) list.innerHTML = "";
  switchSection("courses");
  showToast(`Course "${title}" published!`, "success");
}

async function handleDeleteCourse(courseId) {
  if (!state.currentUser || !["Trainer", "Admin"].includes(state.currentUser.role)) {
    showToast("Only Trainers and Admins can delete courses.", "error");
    return;
  }

  if (useFirebase) {
    await db.collection("courses").doc(courseId).delete();
    await syncDataFromBackend();
  } else {
    previewDb.courses = previewDb.courses.filter((c) => c.courseId !== courseId);
    savePreviewDb();
    await syncDataFromBackend();
  }
  renderAll();
  showToast("Course deleted.");
}

function getEnrollment(courseId) {
  return state.enrollments.find(
    (e) => e.courseId === courseId && e.userId === state.currentUser.uid
  );
}

async function enrollAndOpenCourse(courseId) {
  let enrollment = getEnrollment(courseId);
  if (!enrollment) {
    const enrId = "ENR-" + Math.floor(1000 + Math.random() * 8999);
    enrollment = {
      enrollmentId: enrId,
      userId: state.currentUser.uid,
      courseId,
      completedModules: [],
      progressPercent: 0,
      status: "InProgress",
      enrollDate: new Date().toISOString().slice(0, 10)
    };
    if (useFirebase) {
      await db.collection("enrollments").doc(enrId).set(enrollment);
      await syncDataFromBackend();
    } else {
      previewDb.enrollments.push(enrollment);
      savePreviewDb();
      await syncDataFromBackend();
    }
    showToast("Enrolled in course! Open modules to read or add notes.", "success");
  }
  state.activeCourseId = courseId;
  state.lastQuizResult = null;
  switchSection("player");
}

async function toggleModule(courseId, moduleIdx) {
  const course = state.courses.find((c) => c.courseId === courseId);
  const enrollment = getEnrollment(courseId);
  if (!course || !enrollment) return;

  const updatedModules = [...(enrollment.completedModules || [])];
  const pos = updatedModules.indexOf(moduleIdx);
  if (pos >= 0) {
    updatedModules.splice(pos, 1);
  } else {
    updatedModules.push(moduleIdx);
  }

  const pct = Math.round((updatedModules.length / course.modules.length) * 100);
  const status = pct < 100 && enrollment.status === "Completed" ? "InProgress" : enrollment.status;

  if (useFirebase) {
    await db.collection("enrollments").doc(enrollment.enrollmentId).update({
      completedModules: updatedModules,
      progressPercent: pct,
      status
    });
    await syncDataFromBackend();
  } else {
    enrollment.completedModules = updatedModules;
    enrollment.progressPercent = pct;
    enrollment.status = status;
    savePreviewDb();
  }
  renderAll();
}

async function handleAddModuleNote(event, courseId, moduleIdx, visibility) {
  event.preventDefault();
  const role = state.currentUser.role;

  if (visibility === "public" && !["Trainer", "Admin"].includes(role)) {
    showToast("Only Trainers and Admins can post shared module notes.", "error");
    return;
  }

  const inputEl = document.getElementById(`noteInput_${visibility}_${moduleIdx}`);
  const text = (inputEl ? inputEl.value : "").trim();
  if (!text) {
    showToast("Please write a note before saving.", "error");
    return;
  }

  const noteId = "NOTE-" + Date.now() + "-" + Math.floor(Math.random() * 999);
  const noteObj = {
    noteId,
    courseId,
    moduleIdx,
    visibility,
    ownerUid: state.currentUser.uid,
    authorName: state.currentUser.name,
    authorRole: role,
    text,
    createdAt: new Date().toISOString().slice(0, 10)
  };

  if (useFirebase) {
    await db.collection("moduleNotes").doc(noteId).set(noteObj);
    await syncDataFromBackend();
  } else {
    previewDb.moduleNotes.unshift(noteObj);
    savePreviewDb();
    await syncDataFromBackend();
  }

  showToast(
    visibility === "public"
      ? "Shared note added (visible to all learners)."
      : "Private note saved (visible only to you).",
    "success"
  );
  renderPlayer();
}

async function handleDeleteModuleNote(noteId) {
  const note = state.moduleNotes.find((n) => n.noteId === noteId);
  if (!note) return;

  const canDelete =
    note.ownerUid === state.currentUser.uid ||
    (note.visibility === "public" && state.currentUser.role === "Admin");
  if (!canDelete) {
    showToast("You do not have permission to delete this note.", "error");
    return;
  }

  if (useFirebase) {
    await db.collection("moduleNotes").doc(noteId).delete();
    await syncDataFromBackend();
  } else {
    previewDb.moduleNotes = previewDb.moduleNotes.filter((n) => n.noteId !== noteId);
    savePreviewDb();
    await syncDataFromBackend();
  }

  showToast("Note deleted.");
  renderPlayer();
}

async function submitQuiz(event, courseId) {
  event.preventDefault();
  const course = state.courses.find((c) => c.courseId === courseId);
  const enrollment = getEnrollment(courseId);
  if (!course || !enrollment) return;

  let correct = 0;
  course.quiz.forEach((q, idx) => {
    const selected = document.querySelector(`input[name="q_${idx}"]:checked`);
    if (selected && parseInt(selected.value, 10) === q.answerIndex) {
      correct++;
    }
  });

  const scorePercent = Math.round((correct / course.quiz.length) * 100);
  const passed = scorePercent >= 60;

  if (passed) {
    const allCompleted = course.modules.map((_, i) => i);
    const existingCert = state.certificates.find(
      (c) => c.courseId === courseId && c.userId === state.currentUser.uid
    );

    if (useFirebase) {
      await db.collection("enrollments").doc(enrollment.enrollmentId).update({
        completedModules: allCompleted,
        progressPercent: 100,
        status: "Completed"
      });
      if (!existingCert) {
        const certId = "CERT-SIH-" + Math.floor(1000 + Math.random() * 8999);
        await db.collection("certificates").doc(certId).set({
          certificateId: certId,
          userId: state.currentUser.uid,
          userName: state.currentUser.name,
          department: state.currentUser.department,
          courseId: course.courseId,
          courseTitle: course.title,
          scorePercent,
          issueDate: new Date().toISOString().slice(0, 10)
        });
      }
      await syncDataFromBackend();
    } else {
      enrollment.completedModules = allCompleted;
      enrollment.progressPercent = 100;
      enrollment.status = "Completed";
      if (!existingCert) {
        previewDb.certificates.unshift({
          certificateId: "CERT-SIH-" + Math.floor(1000 + Math.random() * 8999),
          userId: state.currentUser.uid,
          userName: state.currentUser.name,
          department: state.currentUser.department,
          courseId: course.courseId,
          courseTitle: course.title,
          scorePercent,
          issueDate: new Date().toISOString().slice(0, 10)
        });
      }
      savePreviewDb();
      await syncDataFromBackend();
    }

    showToast(`Assessment passed (${scorePercent}%)! Certificate issued.`, "success");
  } else {
    showToast(`Score ${scorePercent}%. Minimum 60% required—please retry.`, "error");
  }

  state.lastQuizResult = { courseId, scorePercent, passed, correct, total: course.quiz.length };
  renderAll();
}

function retryQuiz() {
  state.lastQuizResult = null;
  renderPlayer();
}

async function handlePublishPost(event) {
  event.preventDefault();
  const title = document.getElementById("postTitle").value.trim();
  const tagsRaw = document.getElementById("postTags").value.trim();
  const content = document.getElementById("postContent").value.trim();
  const errorBox = document.getElementById("postValidationError");

  if (!title || !content || title.length < 5 || content.length < 15) {
    errorBox.textContent = "Please provide a descriptive title (min 5 chars) and article content (min 15 chars).";
    errorBox.classList.remove("hidden");
    return;
  }

  errorBox.classList.add("hidden");
  const tags = tagsRaw
    ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean)
    : ["Knowledge"];

  const postId = "KP-" + Date.now();
  const postObj = {
    postId,
    authorUid: state.currentUser.uid,
    authorName: state.currentUser.name,
    authorDept: state.currentUser.department,
    title,
    content,
    tags,
    upvotes: 1,
    createdAt: new Date().toISOString().slice(0, 10)
  };

  if (useFirebase) {
    await db.collection("knowledgePosts").doc(postId).set(postObj);
    await syncDataFromBackend();
  } else {
    previewDb.knowledgePosts.unshift(postObj);
    savePreviewDb();
    await syncDataFromBackend();
  }

  event.target.reset();
  renderAll();
  showToast("Knowledge article published!", "success");
}

async function upvotePost(postId) {
  const post = state.knowledgePosts.find((p) => p.postId === postId);
  if (!post) return;

  if (useFirebase) {
    await db.collection("knowledgePosts").doc(postId).update({
      upvotes: firebase.firestore.FieldValue.increment(1)
    });
    await syncDataFromBackend();
  } else {
    post.upvotes += 1;
    savePreviewDb();
  }
  renderKnowledgePosts();
  renderAnalytics();
}

async function handleChangeUserRole(targetUid, newRole) {
  if (state.currentUser.role !== "Admin") {
    showToast("Only Admins can change user roles.", "error");
    return;
  }

  if (useFirebase) {
    await db.collection("users").doc(targetUid).update({ role: newRole });
    if (targetUid === state.currentUser.uid) {
      state.currentUser.role = newRole;
    }
    await syncDataFromBackend();
  } else {
    const u = previewDb.users.find((x) => x.uid === targetUid);
    if (u) u.role = newRole;
    if (targetUid === state.currentUser.uid) state.currentUser.role = newRole;
    savePreviewDb();
    await syncDataFromBackend();
  }

  renderAll();
  showToast(`Updated role to ${newRole}.`, "success");
}

async function seedDemoData() {
  if (useFirebase) {
    await seedFirestoreDefaults();
    await syncDataFromBackend();
  } else {
    previewDb = createSeedDataset();
    savePreviewDb();
    state.currentUser = previewDb.users.find((u) => u.uid === state.currentUser.uid) || previewDb.users[0];
    await syncDataFromBackend();
  }
  renderAll();
  showToast("Sample data seeded!", "success");
}

function renderAuthGate() {
  const loginScreen = document.getElementById("loginScreen");
  const dashboardScreen = document.getElementById("dashboardScreen");

  loginScreen.classList.toggle("hidden", state.isAuthenticated);
  dashboardScreen.classList.toggle("hidden", !state.isAuthenticated);
}

function renderHeaderAndOverview() {
  if (!state.currentUser) return;
  const role = state.currentUser.role;

  document.getElementById("currentRoleBadge").textContent = role;
  document.getElementById("currentUserName").textContent = state.currentUser.name;
  document.getElementById("welcomeHeading").textContent = `Welcome, ${state.currentUser.name}`;
  document.getElementById("welcomeSub").textContent = `${role} • ${state.currentUser.department} Department`;

  const userEnrollments = state.enrollments.filter((e) => e.userId === state.currentUser.uid);
  const completedCount = userEnrollments.filter((e) => e.status === "Completed").length;
  const userCerts = state.certificates.filter((c) => c.userId === state.currentUser.uid).length;
  const userPosts = state.knowledgePosts.filter((p) => p.authorName === state.currentUser.name).length;

  document.getElementById("ovEnrolled").textContent = userEnrollments.length;
  document.getElementById("ovCompleted").textContent = completedCount;
  document.getElementById("ovBadges").textContent = userCerts;
  document.getElementById("ovPosts").textContent = userPosts;

  const canCreate = role === "Trainer" || role === "Admin";
  document.getElementById("btnShowCreateCourse").classList.toggle("hidden", !canCreate);
  document.getElementById("btnShowCreateCourseOverview").classList.toggle("hidden", !canCreate);
  document.getElementById("btnSeedData").classList.toggle("hidden", !canCreate);

  const permBanner = document.getElementById("rolePermissionBanner");
  if (role === "Admin") {
    permBanner.innerHTML =
      "<strong>Admin Access:</strong> You can create courses, publish <strong>Shared Module Notes</strong> visible to all learners, view organization-wide analytics, and manage user roles.";
  } else if (role === "Trainer") {
    permBanner.innerHTML =
      "<strong>Trainer Access:</strong> You can create courses and add <strong>Shared Module Notes</strong> visible to all Employees, Trainers, and Admins.";
  } else {
    permBanner.innerHTML =
      "<strong>Employee Access:</strong> You can enroll in courses, read Trainer/Admin shared module notes, and add <strong>Private Personal Notes</strong> visible only to you.";
  }
}

function renderCourses() {
  const grid = document.getElementById("coursesGrid");
  const query = (document.getElementById("courseSearch").value || "").trim().toLowerCase();

  const filtered = state.courses.filter((c) => {
    const matchCat = state.selectedCategory === "All" || c.category === state.selectedCategory;
    const matchQuery =
      !query ||
      c.title.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="panel-card"><p class="muted">No courses found. Trainers/Admins can create courses or seed sample data.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((course) => {
      const enr = getEnrollment(course.courseId);
      const pct = enr ? enr.progressPercent : 0;
      const isDone = enr && enr.status === "Completed";
      const btnText = !enr ? "Enroll & Open Modules" : isDone ? "Review Modules & Notes" : "Continue Modules & Notes";

      return `
        <article class="course-card">
          <div>
            <div class="course-meta-top">
              <span class="cat-badge">${escapeHtml(course.category)}</span>
              <span class="duration-tag">${course.durationHours} hrs • ${course.modules.length} modules</span>
            </div>
            <h3>${escapeHtml(course.title)}</h3>
            <p class="muted">${escapeHtml(course.description)}</p>
            <div class="course-trainer">Trainer: <strong>${escapeHtml(course.trainerName)}</strong></div>
          </div>

          <div>
            ${
              enr
                ? `<div class="progress-wrap">
                    <div class="progress-head">
                      <span>${isDone ? "Completed" : "In Progress"}</span>
                      <span>${pct}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill ${isDone ? "done" : ""}" style="width:${pct}%"></div>
                    </div>
                  </div>`
                : ""
            }
            <button class="btn ${isDone ? "btn-success" : "btn-primary"} btn-full" onclick="enrollAndOpenCourse('${escapeHtml(course.courseId)}')">
              ${btnText}
            </button>
            ${
              state.currentUser && (state.currentUser.role === "Admin" || (state.currentUser.role === "Trainer" && course.trainerName === state.currentUser.name))
                ? `<button class="btn btn-outline btn-xs" style="margin-top:8px; width:100%; color:var(--danger);" onclick="handleDeleteCourse('${escapeHtml(course.courseId)}')">Delete Course</button>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPlayer() {
  const container = document.getElementById("playerContainer");
  const metaEl = document.getElementById("playerCourseMeta");
  const course = state.courses.find((c) => c.courseId === state.activeCourseId);
  if (!course || !state.currentUser) {
    metaEl.textContent = "";
    container.innerHTML = `<div class="player-col"><p class="muted">Select a course from Training Courses to view modules and notes.</p></div>`;
    return;
  }

  metaEl.textContent = `${course.category} • ${course.durationHours} hrs • Trainer: ${course.trainerName}`;
  const enrollment = getEnrollment(course.courseId);
  const pct = enrollment ? enrollment.progressPercent : 0;
  const role = state.currentUser.role;
  const canAddShared = role === "Trainer" || role === "Admin";

  const modulesHtml = course.modules
    .map((modRaw, idx) => {
      const mod = typeof modRaw === "string" ? { title: modRaw, summary: "" } : modRaw;
      const done = enrollment && (enrollment.completedModules || []).includes(idx);

      const sharedNotes = state.moduleNotes.filter(
        (n) => n.courseId === course.courseId && n.moduleIdx === idx && n.visibility === "public"
      );
      const privateNotes = state.moduleNotes.filter(
        (n) =>
          n.courseId === course.courseId &&
          n.moduleIdx === idx &&
          n.visibility === "private" &&
          n.ownerUid === state.currentUser.uid
      );

      const renderNoteList = (list, emptyMsg) => {
        if (list.length === 0) {
          return `<p class="muted" style="font-size:12px;">${emptyMsg}</p>`;
        }
        return list
          .map((n) => {
            const canDel = n.ownerUid === state.currentUser.uid || (n.visibility === "public" && role === "Admin");
            return `
              <div class="note-item">
                <div>${escapeHtml(n.text)}</div>
                <div class="note-meta">
                  <span>${escapeHtml(n.authorName)} (${escapeHtml(n.authorRole)}) • ${escapeHtml(n.createdAt)}</span>
                  ${
                    canDel
                      ? `<button type="button" class="note-del-btn" onclick="handleDeleteModuleNote('${escapeHtml(n.noteId)}')">Delete</button>`
                      : ""
                  }
                </div>
              </div>
            `;
          })
          .join("");
      };

      return `
        <div class="module-box ${done ? "completed" : ""}">
          <div class="module-top">
            <div class="module-title">${escapeHtml(mod.title)}</div>
            <button type="button" class="btn btn-xs ${done ? "btn-success" : "btn-outline"}" onclick="toggleModule('${escapeHtml(course.courseId)}', ${idx})">
              ${done ? "✓ Completed" : "Mark Done"}
            </button>
          </div>
          ${mod.summary ? `<p class="module-summary">${escapeHtml(mod.summary)}</p>` : ""}

          <div class="notes-grid">
            <!-- Shared Notes: Visible to ALL; editable by Trainer & Admin -->
            <div class="notes-panel shared">
              <div class="notes-panel-head">
                <span class="notes-panel-title">Shared Module Notes</span>
                <span class="vis-badge public">Visible to All</span>
              </div>
              ${renderNoteList(sharedNotes, "No shared notes from Trainers/Admins yet.")}
              ${
                canAddShared
                  ? `<form class="note-form" onsubmit="handleAddModuleNote(event, '${escapeHtml(course.courseId)}', ${idx}, 'public')">
                      <textarea id="noteInput_public_${idx}" rows="2" placeholder="Add shared note for all learners..." required></textarea>
                      <button type="submit" class="btn btn-primary btn-xs">Post Shared Note</button>
                    </form>`
                  : `<p class="muted" style="font-size:11px; margin-top:6px;">Only Trainers and Admins can post shared notes.</p>`
              }
            </div>

            <!-- Private Notes: Visible ONLY to the owner -->
            <div class="notes-panel private">
              <div class="notes-panel-head">
                <span class="notes-panel-title">My Personal Notes</span>
                <span class="vis-badge private">Only You</span>
              </div>
              ${renderNoteList(privateNotes, "No private notes yet. Only you can view notes added here.")}
              <form class="note-form" onsubmit="handleAddModuleNote(event, '${escapeHtml(course.courseId)}', ${idx}, 'private')">
                <textarea id="noteInput_private_${idx}" rows="2" placeholder="Write private study note (only visible to you)..." required></textarea>
                <button type="submit" class="btn btn-outline btn-xs">Save Private Note</button>
              </form>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const cert = state.certificates.find(
    (c) => c.courseId === course.courseId && c.userId === state.currentUser.uid
  );

  let quizSectionHtml = "";
  const qr = state.lastQuizResult && state.lastQuizResult.courseId === course.courseId ? state.lastQuizResult : null;

  if (qr) {
    if (qr.passed) {
      quizSectionHtml = `
        <div class="result-box pass">
          <h3>Assessment Passed! (${qr.scorePercent}%)</h3>
          <p>You answered ${qr.correct} of ${qr.total} questions correctly.</p>
          ${
            cert
              ? `<p style="margin-top:8px;"><strong>Certificate ID:</strong> ${escapeHtml(cert.certificateId)} • Issued to <strong>${escapeHtml(cert.userName)}</strong></p>`
              : ""
          }
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-success" onclick="switchSection('certificates')">View Certificate</button>
            <button class="btn btn-outline" onclick="switchSection('courses')">Browse Courses</button>
          </div>
        </div>
      `;
    } else {
      quizSectionHtml = `
        <div class="result-box fail">
          <h3>Assessment Not Passed (${qr.scorePercent}%)</h3>
          <p>You answered ${qr.correct} of ${qr.total} correctly. Minimum 60% is required to earn the certificate.</p>
          <button class="btn btn-primary" style="margin-top:10px;" onclick="retryQuiz()">Retry Assessment</button>
        </div>
      `;
    }
  } else {
    const questionsHtml = course.quiz
      .map(
        (q, qIdx) => `
          <div class="quiz-question">
            <p>Q${qIdx + 1}. ${escapeHtml(q.question)}</p>
            ${q.options
              .map(
                (opt, oIdx) => `
                  <label class="quiz-option">
                    <input type="radio" name="q_${qIdx}" value="${oIdx}" required />
                    <span>${escapeHtml(opt)}</span>
                  </label>
                `
              )
              .join("")}
          </div>
        `
      )
      .join("");

    quizSectionHtml = `
      <form onsubmit="submitQuiz(event, '${escapeHtml(course.courseId)}')">
        ${questionsHtml}
        <button type="submit" class="btn btn-primary btn-full" style="margin-top:14px;">
          Submit Skill Assessment
        </button>
      </form>
    `;
  }

  container.innerHTML = `
    <div class="player-col">
      <span class="cat-badge">${escapeHtml(course.category)}</span>
      <h2 style="margin-top:10px;">${escapeHtml(course.title)}</h2>
      <p class="muted" style="margin:6px 0 14px;">${escapeHtml(course.description)}</p>
      <div class="progress-wrap">
        <div class="progress-head">
          <span>Module Progress</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div>
        </div>
      </div>
      <h3 style="margin-top:16px; font-size:16px;">Course Modules &amp; Notes</h3>
      ${modulesHtml}
    </div>

    <div class="player-col">
      <h3>Skill Assessment Quiz</h3>
      <p class="muted">Passing score: 60% • Instant evaluation &amp; certificate</p>
      ${quizSectionHtml}
    </div>
  `;
}

function renderKnowledgePosts() {
  const feed = document.getElementById("knowledgeFeed");
  const query = (document.getElementById("knowledgeSearch").value || "").trim().toLowerCase();

  const posts = state.knowledgePosts.filter((p) => {
    if (!query) return true;
    return (
      p.title.toLowerCase().includes(query) ||
      p.content.toLowerCase().includes(query) ||
      p.authorName.toLowerCase().includes(query) ||
      (p.tags || []).some((t) => t.toLowerCase().includes(query))
    );
  });

  if (posts.length === 0) {
    feed.innerHTML = `<div class="post-card"><p class="muted">No knowledge articles match your search.</p></div>`;
    return;
  }

  feed.innerHTML = posts
    .map(
      (post) => `
        <article class="post-card">
          <div class="post-header">
            <div>
              <h3>${escapeHtml(post.title)}</h3>
              <div class="post-author">
                Shared by <strong>${escapeHtml(post.authorName)}</strong> (${escapeHtml(post.authorDept)}) • ${escapeHtml(post.createdAt)}
              </div>
            </div>
            <button class="upvote-btn" onclick="upvotePost('${escapeHtml(post.postId)}')">
              ▲ ${post.upvotes}
            </button>
          </div>
          <p>${escapeHtml(post.content)}</p>
          <div class="tag-row">
            ${(post.tags || []).map((tag) => `<span class="tag-chip">#${escapeHtml(tag)}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderCertificates() {
  if (!state.currentUser) return;
  const grid = document.getElementById("certificatesGrid");
  const certs = state.certificates.filter((c) => c.userId === state.currentUser.uid);

  if (certs.length === 0) {
    grid.innerHTML = `
      <div class="panel-card">
        <p class="muted">No certificates earned yet for <strong>${escapeHtml(state.currentUser.name)}</strong>. Complete a course assessment to earn one!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = certs
    .map(
      (c) => `
        <div class="cert-card">
          <span class="cert-ribbon">Verified Skill Certificate</span>
          <h3>${escapeHtml(c.courseTitle)}</h3>
          <p style="margin-top:8px;">Awarded to <strong>${escapeHtml(c.userName)}</strong> (${escapeHtml(c.department)})</p>
          <p class="muted" style="margin-top:4px;">Assessment Score: <strong>${c.scorePercent}%</strong> • Issued on ${escapeHtml(c.issueDate)}</p>
          <div class="cert-id">Certificate ID: ${escapeHtml(c.certificateId)}</div>
        </div>
      `
    )
    .join("");
}

function renderAnalytics() {
  if (!state.currentUser) return;
  const totalEnrollments = state.enrollments.length;
  const completedEnrollments = state.enrollments.filter((e) => e.status === "Completed").length;
  const completionRate = totalEnrollments ? Math.round((completedEnrollments / totalEnrollments) * 100) : 0;
  const totalUpvotes = state.knowledgePosts.reduce((sum, p) => sum + (p.upvotes || 0), 0);

  document.getElementById("analyticsKpis").innerHTML = `
    <div class="kpi-card">
      <div class="muted">Active Courses</div>
      <div class="kpi-val">${state.courses.length}</div>
    </div>
    <div class="kpi-card">
      <div class="muted">Enrollments Visible</div>
      <div class="kpi-val">${totalEnrollments}</div>
    </div>
    <div class="kpi-card">
      <div class="muted">Completion Rate</div>
      <div class="kpi-val">${completionRate}%</div>
    </div>
    <div class="kpi-card">
      <div class="muted">Certificates</div>
      <div class="kpi-val">${state.certificates.length}</div>
    </div>
    <div class="kpi-card">
      <div class="muted">Knowledge Posts (${totalUpvotes} upvotes)</div>
      <div class="kpi-val">${state.knowledgePosts.length}</div>
    </div>
  `;

  const categories = ["Technical", "SoftSkills", "Compliance", "Onboarding"];
  const maxCourses = Math.max(1, ...categories.map((cat) => state.courses.filter((c) => c.category === cat).length));

  document.getElementById("categoryBars").innerHTML = categories
    .map((cat) => {
      const catCourseIds = state.courses.filter((c) => c.category === cat).map((c) => c.courseId);
      const enrolledInCat = state.enrollments.filter((e) => catCourseIds.includes(e.courseId)).length;
      const pct = Math.round((catCourseIds.length / maxCourses) * 100);
      return `
        <div class="bar-row">
          <div class="bar-row-head">
            <span>${cat} (${catCourseIds.length} courses)</span>
            <span>${enrolledInCat} enrollments</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join("");

  const contributorMap = {};
  state.knowledgePosts.forEach((p) => {
    if (!contributorMap[p.authorName]) {
      contributorMap[p.authorName] = { name: p.authorName, dept: p.authorDept, posts: 0, upvotes: 0 };
    }
    contributorMap[p.authorName].posts += 1;
    contributorMap[p.authorName].upvotes += p.upvotes || 0;
  });

  const ranked = Object.values(contributorMap).sort((a, b) => b.upvotes - a.upvotes);
  document.getElementById("contributorsTableWrap").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Contributor</th>
          <th>Department</th>
          <th>Articles</th>
          <th>Upvotes</th>
        </tr>
      </thead>
      <tbody>
        ${ranked
          .map(
            (r) => `
              <tr>
                <td><strong>${escapeHtml(r.name)}</strong></td>
                <td>${escapeHtml(r.dept)}</td>
                <td>${r.posts}</td>
                <td>${r.upvotes}</td>
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
  `;

  const adminPanel = document.getElementById("adminUsersPanel");
  const isAdmin = state.currentUser.role === "Admin";
  adminPanel.classList.toggle("hidden", !isAdmin);

  if (isAdmin) {
    document.getElementById("adminUsersTableWrap").innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          ${state.users
            .map(
              (u) => `
                <tr>
                  <td><strong>${escapeHtml(u.name)}</strong></td>
                  <td>${escapeHtml(u.email)}</td>
                  <td>${escapeHtml(u.department || "Engineering")}</td>
                  <td>
                    <select onchange="handleChangeUserRole('${escapeHtml(u.uid)}', this.value)" style="width:auto; padding:4px 8px;">
                      <option value="Employee" ${u.role === "Employee" ? "selected" : ""}>Employee</option>
                      <option value="Trainer" ${u.role === "Trainer" ? "selected" : ""}>Trainer</option>
                      <option value="Admin" ${u.role === "Admin" ? "selected" : ""}>Admin</option>
                    </select>
                  </td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    `;
  }
}

function renderAll() {
  renderAuthGate();
  if (!state.isAuthenticated || !state.currentUser) return;
  renderActiveSection();
  renderHeaderAndOverview();
  renderCourses();
  renderPlayer();
  renderKnowledgePosts();
  renderCertificates();
  renderAnalytics();
}

initFirebaseBackend();
