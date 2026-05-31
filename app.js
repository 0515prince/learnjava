// Base State & LocalStorage Manager
let userProgress = {
  javaCompleted: [], // List of completed java milestone IDs
  englishCompleted: [], // List of completed english milestone IDs
  streakCount: 1,
  lastActiveDate: null
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  loadProgress();
  setupStreak();
  renderRoadmaps();
  setupTabs();
  setupIntroductionBuilder();
  setupHRQuestionsCoach();
  setupRecruiterEmailsHub();
  updateProgressUI();
  
  // Clicking Logo takes back to Dashboard
  document.getElementById("logo-trigger").addEventListener("click", () => {
    switchTab("dashboard-hub");
  });
});

// Setup SPA Navigation
function setupTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(tab => {
    // Only bind tab-btn from main header, avoid subtabs of interview
    if (tab.closest("header") || tab.getAttribute("data-tab") === "dashboard-hub") {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab");
        switchTab(target);
      });
    }
  });
}

function switchTab(tabId) {
  // Hide all sections
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  // Remove active from all tabs
  document.querySelectorAll("header .tab-btn").forEach(t => t.classList.remove("active"));
  
  // Show target section & active tab
  document.getElementById(tabId).classList.add("active");
  const activeBtn = document.querySelector(`header .tab-btn[data-tab="${tabId}"]`);
  if (activeBtn) activeBtn.classList.add("active");
  
  // If clicking milestone tab directly, load first lesson if none is active
  if (tabId === "java-hub" && !document.querySelector("#java-nodes-container .roadmap-node.active")) {
    loadMilestone("java", learningData.java[0].id);
  } else if (tabId === "english-hub" && !document.querySelector("#english-nodes-container .roadmap-node.active")) {
    loadMilestone("english", learningData.english[0].id);
  }
}

// Subtab Navigation inside Interview Hub
function switchInterviewSubtab(subtabId) {
  // Hide all subtab contents
  document.querySelectorAll(".subtab-content").forEach(c => {
    c.style.display = "none";
    c.classList.remove("active");
  });
  // Deactivate all subtab buttons
  document.querySelectorAll("#interview-hub .nav-tabs .tab-btn").forEach(b => b.classList.remove("active"));
  
  // Show active subtab content and set button class active
  const targetContent = document.getElementById(`subtab-${subtabId}`);
  if (targetContent) {
    targetContent.style.display = "grid";
    targetContent.classList.add("active");
  }
  
  const targetBtn = document.getElementById(`btn-subtab-${subtabId}`);
  if (targetBtn) targetBtn.classList.add("active");
}

// Progress State Save/Load
function loadProgress() {
  const stored = localStorage.getItem("bilingual_learning_hub_progress");
  if (stored) {
    try {
      userProgress = JSON.parse(stored);
    } catch (e) {
      console.error("Error loading progress", e);
    }
  }
}

// Save & Sync Data
function saveProgress() {
  localStorage.setItem("bilingual_learning_hub_progress", JSON.stringify(userProgress));
  updateProgressUI();
}

function updateProgressUI() {
  const totalJava = learningData.java.length;
  const totalEng = learningData.english.length;
  
  const javaPct = Math.round((userProgress.javaCompleted.length / totalJava) * 100) || 0;
  const engPct = Math.round((userProgress.englishCompleted.length / totalEng) * 100) || 0;
  
  document.getElementById("java-prog-txt").textContent = `${javaPct}%`;
  document.getElementById("eng-prog-txt").textContent = `${engPct}%`;
  document.getElementById("streak-days").textContent = `${userProgress.streakCount} Day${userProgress.streakCount > 1 ? 's' : ''}`;
}

// Streak Calculation
function setupStreak() {
  const today = new Date().toDateString();
  const lastActive = userProgress.lastActiveDate;
  
  if (lastActive) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastActive === yesterday.toDateString()) {
      userProgress.streakCount += 1;
      userProgress.lastActiveDate = today;
    } else if (lastActive !== today) {
      userProgress.streakCount = 1;
      userProgress.lastActiveDate = today;
    }
  } else {
    userProgress.streakCount = 1;
    userProgress.lastActiveDate = today;
  }
  saveProgress();
}

// Render Interactive Roadmap Nodes
function renderRoadmaps() {
  // 1. Render Java nodes
  const javaContainer = document.getElementById("java-nodes-container");
  javaContainer.innerHTML = "";
  learningData.java.forEach((node, idx) => {
    const isCompleted = userProgress.javaCompleted.includes(node.id);
    const nodeEl = document.createElement("div");
    nodeEl.className = `roadmap-node ${isCompleted ? 'completed' : ''}`;
    nodeEl.id = `node-${node.id}`;
    nodeEl.onclick = () => loadMilestone("java", node.id);
    nodeEl.innerHTML = `
      <span class="node-icon">${isCompleted ? '✓' : '☕'}</span>
      <div class="node-info">
        <h4>${node.title}</h4>
        <p>${node.subtitle}</p>
      </div>
    `;
    javaContainer.appendChild(nodeEl);
  });

  // 2. Render English nodes
  const engContainer = document.getElementById("english-nodes-container");
  engContainer.innerHTML = "";
  learningData.english.forEach((node, idx) => {
    const isCompleted = userProgress.englishCompleted.includes(node.id);
    const nodeEl = document.createElement("div");
    nodeEl.className = `roadmap-node ${isCompleted ? 'completed' : ''}`;
    nodeEl.id = `node-${node.id}`;
    nodeEl.onclick = () => loadMilestone("english", node.id);
    nodeEl.innerHTML = `
      <span class="node-icon">${isCompleted ? '✓' : '🗣️'}</span>
      <div class="node-info">
        <h4>${node.title}</h4>
        <p>${node.subtitle}</p>
      </div>
    `;
    engContainer.appendChild(nodeEl);
  });
}

// Load Lesson Content
function loadMilestone(category, id) {
  const container = category === "java" ? document.getElementById("java-display") : document.getElementById("english-display");
  const dataset = learningData[category];
  const item = dataset.find(x => x.id === id);
  
  if (!item) return;
  
  // Highlight active node in sidebar
  document.querySelectorAll(`#${category}-nodes-container .roadmap-node`).forEach(n => n.classList.remove("active"));
  const nodeElement = document.getElementById(`node-${id}`);
  if (nodeElement) nodeElement.classList.add("active");
  
  // Build Analogy Block HTML
  let analogyHtml = "";
  if (item.analogy) {
    analogyHtml = `
      <div class="analogy-title-box">
        <h3>🧠 Daily-Life Analogy (सुलझा हुआ उदाहरण)</h3>
        <div class="analogy-langs">
          <div class="analogy-lang">
            <span class="lbl">Hindi (आसान भाषा)</span>
            <p>${item.analogy.hindi}</p>
          </div>
          <div class="analogy-lang">
            <span class="lbl">English Explanation</span>
            <p>${item.analogy.english}</p>
          </div>
        </div>
      </div>
    `;
  }
  
  // Build Quiz Block HTML
  let quizHtml = "";
  if (item.quiz) {
    quizHtml = `
      <div class="quiz-section-box">
        <h3>📝 Concept Check Quiz (क्या आपको समझ आया?)</h3>
        <p><strong>Question:</strong> ${item.quiz.question}</p>
        <div class="options-list">
          ${item.quiz.options.map((opt, i) => `
            <div class="option-node" data-index="${i}" onclick="checkQuizAnswer(this, '${category}', '${id}', ${i})">${opt}</div>
          `).join('')}
        </div>
        <div class="quiz-explanation-box" id="quiz-expl-${id}" style="display: none;"></div>
      </div>
    `;
  }
  
  // Build Coding Playground HTML
  let challengeHtml = "";
  if (item.challenge) {
    challengeHtml = `
      <div class="code-playground-box">
        <h3>💻 Practical Coding Playground (करके सीखें!)</h3>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 0.5rem;">${item.challenge.instruction}</p>
        
        <div class="terminal-frame">
          <div class="terminal-header">
            <div class="window-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <span class="terminal-title">Main.java - Interactive Compiler Simulator</span>
          </div>
          
          <div class="code-area">
            <div class="line-numbers-container">
              <div class="line-numbers">1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>10<br>11<br>12<br>13</div>
              <textarea class="code-editor" id="editor-${id}" spellcheck="false">${item.challenge.startCode}</textarea>
            </div>
          </div>
          
          <div class="terminal-output-panel">
            <h4>Terminal Output Console</h4>
            <div class="output-console" id="output-${id}">Click "Run Code" to compile and run your logic.</div>
          </div>
        </div>
        
        <div class="playground-actions">
          <span class="hint-trigger" onclick="alert('💡 HINT: ${item.challenge.hint.replace(/'/g, "\\'")}')">💡 Need a Hint / मदद चाहिए?</span>
          <button class="action-btn" onclick="executePlaygroundCode('${category}', '${id}')">🚀 Run Code</button>
        </div>
      </div>
    `;
  }

  // Build English Flashcards (specific to Helping Verbs / Voice milestones or English landing pages)
  let vocabHtml = "";
  if (id === "eng-voice" || id === "eng-helpers") {
    vocabHtml = `
      <h3 style="margin-top: 2rem;">💡 Premium Flashcards: Vocabulary Interview Boosters</h3>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">Neeche diye gaye words ko flip karke unka Hindi meaning aur sentence use sikhein. (Click on cards to flip!)</p>
      <div class="flashcard-grid">
        ${learningData.vocab.map(v => `
          <div class="flashcard-scene" onclick="this.querySelector('.flashcard').classList.toggle('is-flipped')">
            <div class="flashcard">
              <div class="flashcard-face front">
                <div>
                  <h3>${v.word}</h3>
                  <p>Commonly used in Interviews</p>
                </div>
                <span style="font-size: 0.8rem; color: var(--accent-lang-light);">🔄 Click to flip meaning</span>
              </div>
              <div class="flashcard-face back">
                <span class="meaning-badge">${v.meaning}</span>
                <p style="font-size: 0.9rem; line-height: 1.4; color: #fff; margin-top: 10px;"><strong>Example Use:</strong><br>"${v.example}"</p>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
  
  // Assembly
  container.innerHTML = `
    <div class="lesson-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
      <div>
        <h2>${item.title}</h2>
        <p>${item.subtitle}</p>
      </div>
      <button class="copy-btn" id="speak-lesson-btn-${id}" style="background: rgba(255, 255, 255, 0.05); border: 1px solid var(--accent-lang-light); margin: 0;" onclick="speakLessonContent('${category}', '${id}')">🔊 Listen Lesson (लेसन सुनें)</button>
    </div>
    
    ${analogyHtml}
    
    <div class="lesson-text-body">
      ${item.content}
    </div>
    
    ${challengeHtml}
    
    ${quizHtml}
    
    ${vocabHtml}
    
    <div style="margin-top: 2rem; display: flex; justify-content: space-between;">
      <button class="portal-btn" style="border: 1px solid var(--border-color); background: rgba(255,255,255,0.02); color: var(--text-muted);" onclick="navigateMilestone('${category}', '${id}', -1)">◀ Previous Module</button>
      <button class="portal-btn" id="next-btn-${id}" style="border: 1px solid var(--border-color); background: rgba(255,255,255,0.02); color: var(--text-muted);" onclick="navigateMilestone('${category}', '${id}', 1)">Next Module ▶</button>
    </div>
  `;
}

// Quiz Validator Logic
function checkQuizAnswer(selectedEl, category, milestoneId, choiceIdx) {
  const dataset = learningData[category];
  const milestone = dataset.find(x => x.id === milestoneId);
  if (!milestone) return;
  
  const optionsList = selectedEl.parentElement;
  if (optionsList.querySelector(".correct")) return; 
  
  const correctIdx = milestone.quiz.answer;
  const explanationBox = document.getElementById(`quiz-expl-${milestoneId}`);
  
  if (choiceIdx === correctIdx) {
    selectedEl.classList.add("correct");
    explanationBox.className = "quiz-explanation-box success-accent";
    explanationBox.style.display = "block";
    explanationBox.innerHTML = `
      <strong style="color: var(--success);">✓ Bilkul Sahi Jawab! (Excellent)</strong><br>
      <p style="margin-top: 5px; font-size: 0.95rem;">${milestone.quiz.explanation}</p>
    `;
    
    markMilestoneCompleted(category, milestoneId);
  } else {
    selectedEl.classList.add("incorrect");
    explanationBox.className = "quiz-explanation-box error-accent";
    explanationBox.style.display = "block";
    explanationBox.innerHTML = `
      <strong style="color: var(--error);">❌ Galti ho gayi! (Don't worry, try again)</strong><br>
      <p style="margin-top: 5px; font-size: 0.95rem;">Chuniye hui option theek nahi hai. Ek baar instruction aur real-world analogy ko dobara padhein aur fir sahi option select karein!</p>
    `;
  }
}

// Code Playroom Simulator Engine (Supports New Advanced Playgrounds)
function executePlaygroundCode(category, milestoneId) {
  const dataset = learningData[category];
  const milestone = dataset.find(x => x.id === milestoneId);
  if (!milestone) return;
  
  const editor = document.getElementById(`editor-${milestoneId}`);
  const outputConsole = document.getElementById(`output-${milestoneId}`);
  const userCode = editor.value;
  
  outputConsole.className = "output-console";
  outputConsole.innerHTML = "[JVM Simulation Launcher] Initializing Memory Stack...\n[JVM Simulation Launcher] Compiling Main.java...\n";
  
  setTimeout(() => {
    const isCorrect = milestone.challenge.solutionRegex.test(userCode);
    
    if (isCorrect) {
      let runResult = "";
      if (milestoneId === "java-variables") {
        runResult = "Brand: Redmi\nPrice: 19999.95\n";
      } else if (milestoneId === "java-conditionals") {
        runResult = "Eligible for Interview\n";
      } else if (milestoneId === "java-loops") {
        runResult = "Adding Water Cup Number: 1\nAdding Water Cup Number: 2\nAdding Water Cup Number: 3\nWater is boiling!\n";
      } else if (milestoneId === "java-oops-pillar") {
        runResult = "Eating food...\nSheru is barking!\n";
      } else if (milestoneId === "java-arrays-collections") {
        runResult = "Total Candidates: 1\n";
      } else if (milestoneId === "java-advanced-oops") {
        runResult = "Writing Java codes...\n";
      } else if (milestoneId === "java-exceptions") {
        runResult = "Error handled safely!\n";
      } else if (milestoneId === "java-logic-oddeven") {
        runResult = "Odd\n";
      } else if (milestoneId === "java-logic-factorial") {
        runResult = "Factorial: 24\n";
      } else if (milestoneId === "java-logic-reverse") {
        runResult = "Reversed: AVAJ\n";
      } else if (milestoneId === "java-logic-fizzbuzz") {
        runResult = "Buzz\n";
      } else if (milestoneId === "java-logic-bubblesort") {
        runResult = "Sorted first element: 1\n";
      } else if (milestoneId === "java-logic-git") {
        runResult = "Command to execute: git commit -m 'Initial Commit'\n";
      }
      
      outputConsole.innerHTML += `[JVM Simulation Launcher] Compilation Successful!\n[JVM Simulation Launcher] Running class Main...\n----------------------------------------------------\n${runResult}----------------------------------------------------\n✓ CHALLENGE PASSED! Aapne code ko successfully correct kiya hai. 10 Progress points earned! 🎉`;
      
      markMilestoneCompleted(category, milestoneId);
    } else {
      outputConsole.className = "output-console err";
      outputConsole.innerHTML += `[JVM Simulation Error] Compilation Failed.\n----------------------------------------------------\nError: Sahi logic aur keywords ka upyog nahi kiya gaya.\nHelpful Analogy Check: ${milestone.challenge.hint}\n----------------------------------------------------`;
    }
  }, 1000);
}

// Milestone Completion Handler
function markMilestoneCompleted(category, milestoneId) {
  const completedArray = category === "java" ? userProgress.javaCompleted : userProgress.englishCompleted;
  
  if (!completedArray.includes(milestoneId)) {
    completedArray.push(milestoneId);
    saveProgress();
    renderRoadmaps();
    
    const nodeEl = document.getElementById(`node-${milestoneId}`);
    if (nodeEl) {
      nodeEl.classList.add("completed");
      nodeEl.querySelector(".node-icon").textContent = "✓";
    }
  }
}

// Navigate Next / Previous
function navigateMilestone(category, currentId, direction) {
  const dataset = learningData[category];
  const idx = dataset.findIndex(x => x.id === currentId);
  const nextIdx = idx + direction;
  
  if (nextIdx >= 0 && nextIdx < dataset.length) {
    loadMilestone(category, dataset[nextIdx].id);
  } else {
    if (direction > 0) {
      alert("✨ Congratulations! Aapne is course ke saare lessons successfully poore kar liye hain.");
    } else {
      alert("Pehle chapter par hain!");
    }
  }
}

// Self-Introduction Speech builder
function setupIntroductionBuilder() {
  const fields = ["cv-name", "cv-city", "cv-education", "cv-college", "cv-skills", "cv-goal"];
  
  fields.forEach(field => {
    const el = document.getElementById(field);
    if (el) {
      el.addEventListener("input", rebuildIntroductionSpeech);
    }
  });
  
  const copyBtn = document.getElementById("copy-speech-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", copyIntroductionSpeech);
  }

  const speakBtn = document.getElementById("speak-speech-btn");
  if (speakBtn) {
    speakBtn.addEventListener("click", () => {
      const speechText = document.getElementById("introduction-speech").innerText;
      speakText(speechText, "speak-speech-btn");
    });
  }
  
  rebuildIntroductionSpeech();
}

function rebuildIntroductionSpeech() {
  const name = document.getElementById("cv-name").value || "[Name]";
  const city = document.getElementById("cv-city").value || "[City/State]";
  const education = document.getElementById("cv-education").value || "[Education/Degree]";
  const college = document.getElementById("cv-college").value || "[College/University]";
  const skills = document.getElementById("cv-skills").value || "[Skills learned]";
  const goal = document.getElementById("cv-goal").value || "[Career goals/Targets]";
  
  document.getElementById("lbl-name").textContent = name;
  document.getElementById("lbl-city").textContent = city;
  
  const eduContainer = document.querySelectorAll("#introduction-speech strong");
  if (eduContainer.length >= 3) {
    eduContainer[0].textContent = education;
    eduContainer[1].textContent = college;
    eduContainer[2].textContent = skills;
  }
  
  const spanText = document.querySelector("#introduction-speech span");
  if (spanText) spanText.textContent = goal;
}

function copyIntroductionSpeech() {
  const speechText = document.getElementById("introduction-speech").innerText;
  
  navigator.clipboard.writeText(speechText).then(() => {
    const notify = document.getElementById("copy-notify");
    notify.style.display = "block";
    
    setTimeout(() => {
      notify.style.display = "none";
    }, 4000);
  }).catch(err => {
    console.error("Could not copy speech text", err);
  });
}

// HR Questions Coach Logic
function setupHRQuestionsCoach() {
  const selectEl = document.getElementById("hr-question-select");
  if (!selectEl) return;
  
  selectEl.innerHTML = "";
  learningData.hrCoach.forEach((item, index) => {
    const opt = document.createElement("option");
    opt.value = index;
    opt.textContent = item.question;
    selectEl.appendChild(opt);
  });
  
  selectEl.addEventListener("change", loadHRCoachQuestion);
  
  const copyBtn = document.getElementById("copy-hr-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", copyHRResponseSpeech);
  }

  const speakBtn = document.getElementById("speak-hr-btn");
  if (speakBtn) {
    speakBtn.addEventListener("click", () => {
      const responseText = document.getElementById("hr-response-speech").innerText;
      speakText(responseText, "speak-hr-btn");
    });
  }
  
  // load first question
  loadHRCoachQuestion();
}

function loadHRCoachQuestion() {
  const selectEl = document.getElementById("hr-question-select");
  const idx = selectEl.value;
  const item = learningData.hrCoach[idx];
  
  if (!item) return;
  
  document.getElementById("hr-explanation-box").innerHTML = `
    <strong>💡 Coach's Tip:</strong><br>
    <p style="margin-top: 5px; font-size: 0.95rem; line-height: 1.5;">${item.explanation}</p>
  `;
  
  document.getElementById("hr-response-speech").innerHTML = `"${item.speechTemplate}"`;
}

function copyHRResponseSpeech() {
  const responseText = document.getElementById("hr-response-speech").innerText;
  
  navigator.clipboard.writeText(responseText).then(() => {
    const notify = document.getElementById("copy-hr-notify");
    notify.style.display = "block";
    setTimeout(() => {
      notify.style.display = "none";
    }, 3000);
  }).catch(err => {
    console.error("Could not copy HR response speech", err);
  });
}

// Recruiter Email Hub Logic
function setupRecruiterEmailsHub() {
  const selectEl = document.getElementById("email-template-select");
  if (!selectEl) return;
  
  selectEl.innerHTML = "";
  learningData.emails.forEach((item, index) => {
    const opt = document.createElement("option");
    opt.value = index;
    opt.textContent = item.title;
    selectEl.appendChild(opt);
  });
  
  selectEl.addEventListener("change", loadRecruiterEmail);
  
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", copyRecruiterEmail);
  }
  
  // load first email
  loadRecruiterEmail();
}

function loadRecruiterEmail() {
  const selectEl = document.getElementById("email-template-select");
  const idx = selectEl.value;
  const item = learningData.emails[idx];
  
  if (!item) return;
  
  document.getElementById("email-body-box").innerHTML = `<strong>Subject:</strong> ${item.subject}\n\n<strong>Body:</strong>\n${item.body}`;
}

function copyRecruiterEmail() {
  const selectEl = document.getElementById("email-template-select");
  const idx = selectEl.value;
  const item = learningData.emails[idx];
  if (!item) return;
  
  const fullEmailText = `Subject: ${item.subject}\n\n${item.body}`;
  
  navigator.clipboard.writeText(fullEmailText).then(() => {
    const notify = document.getElementById("copy-email-notify");
    notify.style.display = "block";
    setTimeout(() => {
      notify.style.display = "none";
    }, 3000);
  }).catch(err => {
    console.error("Could not copy email draft", err);
  });
}

// Text-to-Speech (TTS) Engine using Web Speech API
let currentSpeechUtterance = null;

function speakText(text, buttonId) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;

  // If already speaking, cancel it and reset states
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    if (btn.classList.contains("speaking-active")) {
      resetSpeechButton(btn);
      return;
    }
  }

  // Deactivate all other active speech buttons
  document.querySelectorAll(".copy-btn").forEach(b => {
    if (b.classList.contains("speaking-active")) {
      resetSpeechButton(b);
    }
  });

  // Prepare new speech utterance
  const cleanText = text.replace(/<[^>]*>/g, '').replace(/["']/g, '');
  currentSpeechUtterance = new SpeechSynthesisUtterance(cleanText);
  currentSpeechUtterance.lang = "en-US";
  currentSpeechUtterance.rate = 0.90; // Slower elegant rate for clear learning

  currentSpeechUtterance.onstart = () => {
    btn.classList.add("speaking-active");
    if (btn.id.startsWith("speak-lesson-btn-")) {
      btn.innerHTML = "🛑 Stop Lesson (रोकें)";
    } else {
      btn.innerHTML = "🛑 Stop (रुकें)";
    }
    btn.style.background = "var(--error)";
    btn.style.borderColor = "var(--error)";
  };

  currentSpeechUtterance.onend = currentSpeechUtterance.onerror = () => {
    resetSpeechButton(btn);
  };

  window.speechSynthesis.speak(currentSpeechUtterance);
}

function resetSpeechButton(btn) {
  btn.classList.remove("speaking-active");
  btn.style.background = "rgba(255, 255, 255, 0.05)";
  btn.style.borderColor = "var(--accent-lang-light)";
  
  if (btn.id.startsWith("speak-lesson-btn-")) {
    btn.innerHTML = "🔊 Listen Lesson (लेसन सुनें)";
  } else {
    btn.innerHTML = "🔊 Listen (सुनें)";
  }
}

// Speak full milestone content
function speakLessonContent(category, id) {
  const dataset = learningData[category];
  const item = dataset.find(x => x.id === id);
  if (!item) return;

  const btnId = `speak-lesson-btn-${id}`;
  
  // Prepare reading sequence
  let textToSpeak = `${item.title}. ${item.subtitle}. `;
  if (item.analogy) {
    textToSpeak += `Analogy. ${item.analogy.english}. `;
  }
  
  // Append body content and clean HTML tags
  const cleanBody = item.content.replace(/<[^>]*>/g, ' ').replace(/["']/g, '');
  textToSpeak += cleanBody;

  // If there's a quiz, read that too!
  if (item.quiz) {
    textToSpeak += ` Let's test your understanding. Question: ${item.quiz.question}`;
  }

  speakText(textToSpeak, btnId);
}
