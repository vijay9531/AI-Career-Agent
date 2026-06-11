/**
 * PathCraft AI - Master Application Controller
 * Manages State, Form Wizard Navigation, UI Render Orchestration,
 * Interactive checklists, local storage persistence, and chatbot actions.
 */

document.addEventListener("DOMContentLoaded", () => {
  // App States
  let currentStep = 1;
  const totalSteps = 3;
  let activePace = "medium";
  let activeRoadmap = null;
  let completedDays = [];
  let acquiredSkills = [];
  let currentCardIndex = 0;
  
  // DOM Elements - Wizard
  const wizardContainer = document.getElementById("wizardContainer");
  const step1 = document.getElementById("step1");
  const step2 = document.getElementById("step2");
  const step3 = document.getElementById("step3");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");
  const progressLine = document.getElementById("wizardProgressLine");
  const dots = [document.getElementById("dot1"), document.getElementById("dot2"), document.getElementById("dot3")];
  
  // DOM Elements - Inputs
  const studentDegree = document.getElementById("studentDegree");
  const priorExp = document.getElementById("priorExp");
  const careerPreset = document.getElementById("careerPreset");
  const customCareerGroup = document.getElementById("customCareerGroup");
  const customCareer = document.getElementById("customCareer");
  const paceCards = document.querySelectorAll(".option-card[data-pace]");
  const coachStyle = document.getElementById("coachStyle");
  
  // DOM Elements - Settings Modal
  const settingsModal = document.getElementById("settingsModal");
  const openSettingsBtn = document.getElementById("openSettingsBtn");
  const closeSettingsBtn = document.getElementById("closeSettingsBtn");
  const saveKeysBtn = document.getElementById("saveKeysBtn");
  const clearAllKeysBtn = document.getElementById("clearAllKeysBtn");
  const activeEngineSelect = document.getElementById("activeEngineSelect");
  const claudeKeyInput = document.getElementById("claudeKeyInput");
  const geminiKeyInput = document.getElementById("geminiKeyInput");
  const llamaKeyInput = document.getElementById("llamaKeyInput");
  const groqKeyInput = document.getElementById("groqKeyInput");
  const claudeKeySection = document.getElementById("claudeKeySection");
  const geminiKeySection = document.getElementById("geminiKeySection");
  const llamaKeySection = document.getElementById("llamaKeySection");
  const groqKeySection = document.getElementById("groqKeySection");
  
  // DOM Elements - Dashboard Containers
  const dashboardContainer = document.getElementById("dashboardContainer");
  const dashboardHeadline = document.getElementById("dashboardHeadline");
  const dashboardBio = document.getElementById("dashboardBio");
  const pathFullDescription = document.getElementById("pathFullDescription");
  const statSalary = document.getElementById("statSalary");
  const statDemand = document.getElementById("statDemand");
  const statPace = document.getElementById("statPace");
  const apiModeBadge = document.getElementById("apiModeBadge");
  const overviewCircularProgress = document.getElementById("overviewCircularProgress");
  const progressValueText = document.getElementById("progressValueText");
  const progressSubText = document.getElementById("progressSubText");
  
  // Tabs & Nav
  const navItems = document.querySelectorAll(".nav-item[data-tab]");
  const tabs = document.querySelectorAll(".dashboard-tab");
  const restartWizardBtn = document.getElementById("restartWizardBtn");
  const expandAllWeeksBtn = document.getElementById("expandAllWeeksBtn");
  
  // Loader
  const loaderOverlay = document.getElementById("loaderOverlay");
  const loaderText = document.getElementById("loaderText");
  
  // Flashcards
  const flashcardElement = document.getElementById("flashcardElement");
  const flashcardTerm = document.getElementById("flashcardTerm");
  const flashcardDef = document.getElementById("flashcardDef");
  const prevCardBtn = document.getElementById("prevCardBtn");
  const nextCardBtn = document.getElementById("nextCardBtn");
  const flashcardIndexText = document.getElementById("flashcardIndexText");
  
  // Chat
  const chatInput = document.getElementById("chatInput");
  const sendChatBtn = document.getElementById("sendChatBtn");
  const chatFeed = document.getElementById("chatFeed");

  // AI Assist DOM Elements
  const assistConceptTags = document.getElementById("assistConceptTags");
  const assistQueryInput = document.getElementById("assistQueryInput");
  const searchAssistBtn = document.getElementById("searchAssistBtn");
  const assistResultsSub = document.getElementById("assistResultsSub");
  const assistLoader = document.getElementById("assistLoader");
  const assistContent = document.getElementById("assistContent");
  const docLinksContainer = document.getElementById("docLinksContainer");
  const videoLinksContainer = document.getElementById("videoLinksContainer");

  // ==========================================
  // INITIALIZATION & SETTINGS MODAL
  // ==========================================
  
  // Initialize dynamic engine state on boot (Default to Offline - works without API keys)
  if (!localStorage.getItem("pathcraft_active_engine")) {
    localStorage.setItem("pathcraft_active_engine", "offline");
  }
  updateApiBadge();
  loadSavedState();

  function toggleKeySections() {
    const selected = activeEngineSelect.value;
    if (selected === "claude") {
      claudeKeySection.style.display = "block";
      geminiKeySection.style.display = "none";
      llamaKeySection.style.display = "none";
      groqKeySection.style.display = "none";
    } else if (selected === "gemini") {
      claudeKeySection.style.display = "none";
      geminiKeySection.style.display = "block";
      llamaKeySection.style.display = "none";
      groqKeySection.style.display = "none";
    } else if (selected === "llama") {
      claudeKeySection.style.display = "none";
      geminiKeySection.style.display = "none";
      llamaKeySection.style.display = "block";
      groqKeySection.style.display = "none";
    } else if (selected === "groq") {
      claudeKeySection.style.display = "none";
      geminiKeySection.style.display = "none";
      llamaKeySection.style.display = "none";
      groqKeySection.style.display = "block";
    } else {
      claudeKeySection.style.display = "none";
      geminiKeySection.style.display = "none";
      llamaKeySection.style.display = "none";
      groqKeySection.style.display = "none";
    }
  }

  activeEngineSelect.addEventListener("change", toggleKeySections);

  openSettingsBtn.addEventListener("click", () => {
    // Load keys and selected engine on open
    activeEngineSelect.value = typeof getEngineType === "function" ? getEngineType() : "offline";
    claudeKeyInput.value = localStorage.getItem("pathcraft_claude_api_key") || "";
    geminiKeyInput.value = localStorage.getItem("pathcraft_gemini_api_key") || "";
    llamaKeyInput.value = localStorage.getItem("pathcraft_llama_api_key") || "";
    groqKeyInput.value = localStorage.getItem("pathcraft_groq_api_key") || "";
    
    toggleKeySections();
    settingsModal.classList.add("active");
  });

  closeSettingsBtn.addEventListener("click", () => {
    settingsModal.classList.remove("active");
  });

  saveKeysBtn.addEventListener("click", () => {
    const activeEngine = activeEngineSelect.value;
    const claudeKey = claudeKeyInput.value.trim();
    const geminiKey = geminiKeyInput.value.trim();
    const llamaKey = llamaKeyInput.value.trim();
    const groqKey = groqKeyInput.value.trim();

    // Verify key configuration matching engine choice
    if (activeEngine === "claude" && !claudeKey) {
      alert("Please enter a valid Anthropic Claude API Key!");
      return;
    }
    if (activeEngine === "gemini" && !geminiKey) {
      alert("Please enter a valid Google Gemini API Key!");
      return;
    }
    if (activeEngine === "llama" && !llamaKey) {
      alert("Please enter a valid OpenRouter API Key for Llama 4!");
      return;
    }
    if (activeEngine === "groq" && !groqKey) {
      alert("Please enter a valid Groq API Key!");
      return;
    }

    // Save configuration parameters
    localStorage.setItem("pathcraft_active_engine", activeEngine);
    if (claudeKey) localStorage.setItem("pathcraft_claude_api_key", claudeKey);
    else localStorage.removeItem("pathcraft_claude_api_key");

    if (geminiKey) localStorage.setItem("pathcraft_gemini_api_key", geminiKey);
    else localStorage.removeItem("pathcraft_gemini_api_key");

    if (llamaKey) localStorage.setItem("pathcraft_llama_api_key", llamaKey);
    else localStorage.removeItem("pathcraft_llama_api_key");

    if (groqKey) localStorage.setItem("pathcraft_groq_api_key", groqKey);
    else localStorage.removeItem("pathcraft_groq_api_key");

    updateApiBadge();
    settingsModal.classList.remove("active");
    alert("Configuration successfully saved!");
  });

  clearAllKeysBtn.addEventListener("click", () => {
    localStorage.removeItem("pathcraft_active_engine");
    localStorage.removeItem("pathcraft_claude_api_key");
    localStorage.removeItem("pathcraft_gemini_api_key");
    localStorage.removeItem("pathcraft_llama_api_key");
    localStorage.removeItem("pathcraft_groq_api_key");
    
    claudeKeyInput.value = "";
    geminiKeyInput.value = "";
    llamaKeyInput.value = "";
    groqKeyInput.value = "";
    activeEngineSelect.value = "offline";
    
    toggleKeySections();
    updateApiBadge();
    settingsModal.classList.remove("active");
    alert("All configurations cleared. Running in Offline Mode.");
  });

  function updateApiBadge() {
    const engine = typeof getEngineType === "function" ? getEngineType() : (hasApiKey() ? "claude" : "offline");
    if (engine === "claude") {
      apiModeBadge.innerHTML = `<i class="fa-solid fa-brain"></i> Claude Engine Active`;
      apiModeBadge.style.background = "rgba(139, 92, 246, 0.15)";
      apiModeBadge.style.color = "var(--secondary-glow)";
    } else if (engine === "gemini") {
      apiModeBadge.innerHTML = `<i class="fa-solid fa-robot"></i> Gemini Engine Active`;
      apiModeBadge.style.background = "rgba(59, 130, 246, 0.15)";
      apiModeBadge.style.color = "var(--accent-cyan)";
    } else if (engine === "llama") {
      apiModeBadge.innerHTML = `<i class="fa-solid fa-fire"></i> Llama 4 Engine Active`;
      apiModeBadge.style.background = "rgba(249, 115, 22, 0.15)";
      apiModeBadge.style.color = "var(--primary-glow)";
    } else if (engine === "groq") {
      apiModeBadge.innerHTML = `<i class="fa-solid fa-bolt"></i> Groq Engine Active`;
      apiModeBadge.style.background = "rgba(20, 184, 166, 0.15)";
      apiModeBadge.style.color = "#14b8a6";
    } else {
      apiModeBadge.innerHTML = `<i class="fa-solid fa-wifi"></i> Offline Engine`;
      apiModeBadge.style.background = "rgba(16, 185, 129, 0.1)";
      apiModeBadge.style.color = "var(--success-glow)";
    }
  }

  // ==========================================
  // MULTI-STEP FORM WIZARD HANDLERS
  // ==========================================

  // Toggle custom career text input
  careerPreset.addEventListener("change", (e) => {
    if (e.target.value === "custom") {
      customCareerGroup.style.display = "block";
      customCareer.focus();
    } else {
      customCareerGroup.style.display = "none";
    }
  });

  // Handle learning pace selector cards
  paceCards.forEach(card => {
    card.addEventListener("click", () => {
      paceCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      activePace = card.dataset.pace;
    });
  });

  // Navigate forward in the wizard
  nextBtn.addEventListener("click", () => {
    if (currentStep < totalSteps) {
      if (currentStep === 2 && careerPreset.value === "custom" && !customCareer.value.trim()) {
        alert("Please enter a custom career pathway specialization!");
        return;
      }
      currentStep++;
      updateWizardUI();
    } else {
      // Trigger Roadmap Synthesis
      compileRoadmapData();
    }
  });

  // Navigate backward in the wizard
  prevBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      updateWizardUI();
    }
  });

  function updateWizardUI() {
    // Show/Hide steps
    step1.classList.remove("active");
    step2.classList.remove("active");
    step3.classList.remove("active");
    
    if (currentStep === 1) {
      step1.classList.add("active");
      prevBtn.style.visibility = "hidden";
      nextBtn.innerHTML = `Continue <i class="fa-solid fa-arrow-right"></i>`;
    } else if (currentStep === 2) {
      step2.classList.add("active");
      prevBtn.style.visibility = "visible";
      nextBtn.innerHTML = `Continue <i class="fa-solid fa-arrow-right"></i>`;
    } else if (currentStep === 3) {
      step3.classList.add("active");
      prevBtn.style.visibility = "visible";
      nextBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Build My Path`;
    }

    // Update Progress dots
    dots.forEach((dot, index) => {
      dot.classList.remove("active", "complete");
      if (index + 1 < currentStep) {
        dot.classList.add("complete");
      } else if (index + 1 === currentStep) {
        dot.classList.add("active");
      }
    });

    // Update progress connection line
    const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;
    progressLine.style.width = `${progressPercent}%`;
  }

  // ==========================================
  // ROADMAP COMPILATION & GENERATION
  // ==========================================

  async function compileRoadmapData() {
    const student = studentDegree.value;
    const skillsLearnt = priorExp.value || "None";
    const selectedPreset = careerPreset.value;
    const tone = coachStyle.value;
    
    let pathLabel = "";
    if (selectedPreset === "custom") {
      pathLabel = customCareer.value.trim();
    } else {
      pathLabel = careerPreset.options[careerPreset.selectedIndex].text;
    }

    // Toggle loader screen
    loaderText.innerText = hasApiKey() ? "Synthesizing career models..." : "Tailoring pathway presets...";
    loaderOverlay.classList.add("active");

    try {
      if (hasApiKey()) {
        // AI Generator Active Mode
        const promptBackground = `Student degree/year: ${student}, prior skills: ${skillsLearnt}, AI Coach Tone selected: ${tone}`;
        activeRoadmap = await generateAIPortfolioRoadmap(promptBackground, pathLabel, activePace);
      } else {
        // Offline Engine Local Mode
        if (selectedPreset === "custom") {
          // If offline and custom entered, map to the closest matching preset or fallback to webdev
          const textQuery = customCareer.value.toLowerCase();
          let matchedKey = "webdev";
          if (textQuery.includes("data") || textQuery.includes("analyst")) matchedKey = "datascience";
          else if (textQuery.includes("ai") || textQuery.includes("ml") || textQuery.includes("intelligence")) matchedKey = "ai";
          else if (textQuery.includes("sec") || textQuery.includes("hack") || textQuery.includes("cyber")) matchedKey = "cybersecurity";
          else if (textQuery.includes("cloud") || textQuery.includes("aws")) matchedKey = "cloud";
          else if (textQuery.includes("devops") || textQuery.includes("sys")) matchedKey = "devops";
          
          activeRoadmap = tailorRoadmap(matchedKey, student, activePace);
          // Customize custom labels
          activeRoadmap.title = `${pathLabel} (Offline Custom)`;
        } else {
          activeRoadmap = tailorRoadmap(selectedPreset, student, activePace);
        }
      }

      // Reset state for new roadmaps
      completedDays = [];
      acquiredSkills = [];
      currentCardIndex = 0;
      
      // Inject details into profile tags
      activeRoadmap.studentBackground = student;
      activeRoadmap.targetCareer = pathLabel;
      activeRoadmap.coachStyle = tone;

      // Render the Dashboard UI
      renderDashboard();
      
      // Cache details in local storage
      saveCurrentState();

      // Transmit user to dashboard
      setTimeout(() => {
        loaderOverlay.classList.remove("active");
        wizardContainer.style.display = "none";
        dashboardContainer.classList.add("active");
      }, 800);

    } catch (error) {
      loaderOverlay.classList.remove("active");
      alert(`Synthesis Failed: ${error.message}\nRunning local presets inside instead.`);
      
      // Automatic fallback in case AI errors out
      activeRoadmap = tailorRoadmap(selectedPreset === "custom" ? "webdev" : selectedPreset, student, activePace);
      activeRoadmap.studentBackground = student;
      activeRoadmap.targetCareer = pathLabel;
      
      renderDashboard();
      saveCurrentState();

      setTimeout(() => {
        wizardContainer.style.display = "none";
        dashboardContainer.classList.add("active");
      }, 800);
    }
  }

  // ==========================================
  // DASHBOARD RENDER ENGINE
  // ==========================================

  function renderDashboard() {
    if (!activeRoadmap) return;

    // 1. Render Overview metrics
    dashboardHeadline.innerText = activeRoadmap.title;
    dashboardBio.innerText = `Custom 30-Day path compiled for a ${activeRoadmap.studentBackground}. Style: ${activeRoadmap.coachStyle || 'Supportive'}.`;
    pathFullDescription.innerText = activeRoadmap.description;
    
    const salaryVal = activeRoadmap.salaryTrend || "$70k - $120k";
    statSalary.innerText = salaryVal;
    statSalary.className = salaryVal.length > 25 ? "long-text" : "";

    const demandVal = activeRoadmap.marketDemand || "High";
    statDemand.innerText = demandVal;
    statDemand.className = demandVal.length > 25 ? "long-text" : "";

    const paceVal = activeRoadmap.hourRequirement || "3 hrs/day";
    statPace.innerText = paceVal;
    statPace.className = paceVal.length > 25 ? "long-text" : "";

    // 2. Render Timeline Accordions
    renderTimelineTab();

    // 3. Render Skill Trees
    renderSkillsTab();

    // 4. Render Projects List
    renderProjectsTab();

    // 5. Render Prep Vault Tab
    renderPrepTab();

    // 6. Update general mastery percentages
    updateMasteryMetrics();

    // 7. Render AI Assist Tags
    renderAssistTags();

    // 8. Render Learning Activity Heatmap
    renderHeatmap();
  }

  // Render weekly checklists
  function renderTimelineTab() {
    const timelineContainer = document.getElementById("timelineAccordionContainer");
    timelineContainer.innerHTML = "";

    activeRoadmap.weeks.forEach((week, wIdx) => {
      const weekCard = document.createElement("div");
      weekCard.className = "week-card glass-panel";
      if (wIdx === 0) weekCard.classList.add("expanded"); // Expand week 1 by default

      // Compute weekly progress
      const totalWeekDays = week.days.length;
      const doneWeekDays = week.days.filter(d => completedDays.includes(d.day)).length;
      
      weekCard.innerHTML = `
        <div class="week-header">
          <div class="week-header-left">
            <span class="week-badge">Week ${week.weekNum}</span>
            <span class="week-title">${week.title}</span>
          </div>
          <div class="week-header-right">
            <span class="week-counter-text" id="week-${week.weekNum}-progress">${doneWeekDays}/${totalWeekDays} Complete</span>
            <i class="fa-solid fa-chevron-down" style="transition: var(--transition-smooth);"></i>
          </div>
        </div>
        <div class="week-body" style="${wIdx === 0 ? 'max-height: 2500px;' : ''}">
          <div class="week-content">
            <p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 14px;">${week.description}</p>
            <div class="days-list" id="days-list-week-${week.weekNum}"></div>
          </div>
        </div>
      `;

      // Accordion Event toggle
      weekCard.querySelector(".week-header").addEventListener("click", () => {
        const body = weekCard.querySelector(".week-body");
        const isCollapsed = weekCard.classList.toggle("expanded");
        body.style.maxHeight = isCollapsed ? "2500px" : "0px";
      });

      const daysList = weekCard.querySelector(".days-list");
      week.days.forEach(day => {
        const dayRow = document.createElement("div");
        const isChecked = completedDays.includes(day.day);
        dayRow.className = `day-row ${isChecked ? 'checked' : ''}`;
        
        dayRow.innerHTML = `
          <div class="day-checkbox ${isChecked ? 'checked' : ''}" data-day="${day.day}">
            <i class="fa-solid fa-check"></i>
          </div>
          <div class="day-details">
            <div class="day-num">Day ${day.day}</div>
            <div class="day-title">${day.title}</div>
            <div class="day-task">${day.task}</div>
            ${day.resources ? `<div class="day-resources"><i class="fa-solid fa-graduation-cap"></i> ${day.resources}</div>` : ''}
          </div>
        `;

        // Checkbox click toggle triggers
        const cb = dayRow.querySelector(".day-checkbox");
        cb.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleDayCheck(day.day, cb, dayRow, week.weekNum, week.days);
        });

        daysList.appendChild(dayRow);
      });

      timelineContainer.appendChild(weekCard);
    });
  }

  // Handle Day checklists
  function toggleDayCheck(dayNum, checkboxElem, rowElem, weekNum, weekDays) {
    const idx = completedDays.indexOf(dayNum);
    if (idx === -1) {
      completedDays.push(dayNum);
      checkboxElem.classList.add("checked");
      rowElem.classList.add("checked");
    } else {
      completedDays.splice(idx, 1);
      checkboxElem.classList.remove("checked");
      rowElem.classList.remove("checked");
    }

    // Refresh weekly counters
    const doneWeekDays = weekDays.filter(d => completedDays.includes(d.day)).length;
    document.getElementById(`week-${weekNum}-progress`).innerText = `${doneWeekDays}/${weekDays.length} Complete`;

    // Refresh general progress ring
    updateMasteryMetrics();
    renderHeatmap();
    saveCurrentState();
  }

  // Render Skill tag clouds
  function renderSkillsTab() {
    const container = document.getElementById("skillsMatrixContainer");
    container.innerHTML = "";

    // Categorize skills to render beautifully
    const categories = {};
    activeRoadmap.skills.forEach(skill => {
      const cat = skill.category || "General Core";
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(skill.name);
    });

    for (const [category, skillNames] of Object.entries(categories)) {
      const section = document.createElement("div");
      section.className = "skill-category-section glass-panel";
      
      section.innerHTML = `
        <h4 class="skill-category-title">
          <i class="fa-solid fa-circle-notch" style="color: var(--primary-glow);"></i>
          <span>${category}</span>
        </h4>
        <div class="skills-node-grid"></div>
      `;

      const grid = section.querySelector(".skills-node-grid");
      skillNames.forEach(skillName => {
        const node = document.createElement("div");
        const isAcquired = acquiredSkills.includes(skillName);
        node.className = `skill-node ${isAcquired ? 'acquired' : ''}`;
        
        node.innerHTML = `
          <i class="${isAcquired ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle'}"></i>
          <span>${skillName}</span>
        `;

        node.addEventListener("click", () => {
          toggleSkillNode(skillName, node);
        });

        grid.appendChild(node);
      });

      container.appendChild(section);
    }
  }

  function toggleSkillNode(skillName, nodeElem) {
    const idx = acquiredSkills.indexOf(skillName);
    const icon = nodeElem.querySelector("i");
    
    if (idx === -1) {
      acquiredSkills.push(skillName);
      nodeElem.classList.add("acquired");
      icon.className = "fa-solid fa-circle-check";
    } else {
      acquiredSkills.splice(idx, 1);
      nodeElem.classList.remove("acquired");
      icon.className = "fa-regular fa-circle";
    }
    
    saveCurrentState();
  }

  // Render portfolio details
  function renderProjectsTab() {
    const container = document.getElementById("projectsContainer");
    container.innerHTML = "";

    activeRoadmap.projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "project-card glass-panel";
      
      const diffClass = (project.difficulty || "intermediate").toLowerCase();
      
      card.innerHTML = `
        <span class="project-difficulty ${diffClass}">${project.difficulty}</span>
        <h3>${project.title}</h3>
        
        <div class="project-tech">
          ${project.techStack.map(tech => `<span class="tech-badge">${tech}</span>`).join("")}
        </div>
        
        <p class="project-summary">${project.summary}</p>
        
        <div class="project-steps-header">Development Milestones:</div>
        <ul class="project-steps">
          ${project.steps.map(step => `<li>${step}</li>`).join("")}
        </ul>
      `;

      container.appendChild(card);
    });
  }

  // Render Q&A lists
  function renderPrepTab() {
    const qnaContainer = document.getElementById("qnaListContainer");
    qnaContainer.innerHTML = "";

    activeRoadmap.interviewPrep.qna.forEach(item => {
      const qnaCard = document.createElement("div");
      qnaCard.className = "qna-item glass-panel";
      
      qnaCard.innerHTML = `
        <div class="qna-question">
          <span>${item.question}</span>
          <i class="fa-solid fa-plus" style="transition: var(--transition-smooth);"></i>
        </div>
        <div class="qna-answer">
          <p>${item.answer}</p>
        </div>
      `;

      qnaCard.querySelector(".qna-question").addEventListener("click", () => {
        const isCollapsed = qnaCard.classList.toggle("expanded");
        const answer = qnaCard.querySelector(".qna-answer");
        answer.style.maxHeight = isCollapsed ? "300px" : "0px";
      });

      qnaContainer.appendChild(qnaCard);
    });

    // Populate initial flashcard
    currentCardIndex = 0;
    updateFlashcardUI();
  }

  function updateFlashcardUI() {
    const cardData = activeRoadmap.interviewPrep.flashcards;
    if (!cardData || cardData.length === 0) return;

    // Reset card flip
    flashcardElement.classList.remove("flipped");

    // Load data
    setTimeout(() => {
      flashcardTerm.innerText = cardData[currentCardIndex].term;
      flashcardDef.innerText = cardData[currentCardIndex].definition;
      flashcardIndexText.innerText = `${currentCardIndex + 1} / ${cardData.length}`;
    }, 150);
  }

  // Flip Flashcards
  flashcardElement.addEventListener("click", () => {
    flashcardElement.classList.toggle("flipped");
  });

  prevCardBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const cardData = activeRoadmap.interviewPrep.flashcards;
    if (currentCardIndex > 0) {
      currentCardIndex--;
      updateFlashcardUI();
    }
  });

  nextCardBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const cardData = activeRoadmap.interviewPrep.flashcards;
    if (currentCardIndex < cardData.length - 1) {
      currentCardIndex++;
      updateFlashcardUI();
    }
  });

  // Calculate & Draw Conic-Gradients on progress wheels
  function updateMasteryMetrics() {
    const totalDays = 30;
    const completedCount = completedDays.length;
    const masteryPercentage = Math.round((completedCount / totalDays) * 100);

    // Render numbers
    progressValueText.innerText = `${masteryPercentage}%`;
    progressSubText.innerText = `${completedCount}/${totalDays} Days Completed`;

    // Draw Wheel Conic-Gradients
    overviewCircularProgress.style.background = `conic-gradient(var(--primary-glow) ${masteryPercentage * 3.6}deg, rgba(255, 255, 255, 0.05) 0deg)`;
  }

  // ==========================================
  // SIDEBAR NAVIGATION & TAB ROUTER
  // ==========================================

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      const selectedTab = item.dataset.tab;
      tabs.forEach(tab => {
        tab.classList.remove("active");
        if (tab.id === `tab-${selectedTab}`) {
          tab.classList.add("active");
        }
      });
    });
  });

  // Expand/Collapse All Weeks toggle
  let allWeeksExpanded = false;
  expandAllWeeksBtn.addEventListener("click", () => {
    allWeeksExpanded = !allWeeksExpanded;
    const weekCards = document.querySelectorAll(".week-card");
    weekCards.forEach(weekCard => {
      const body = weekCard.querySelector(".week-body");
      if (allWeeksExpanded) {
        weekCard.classList.add("expanded");
        body.style.maxHeight = "2500px";
      } else {
        weekCard.classList.remove("expanded");
        body.style.maxHeight = "0px";
      }
    });
    expandAllWeeksBtn.innerHTML = allWeeksExpanded
      ? '<i class="fa-solid fa-arrows-up-down"></i> Collapse All'
      : '<i class="fa-solid fa-arrows-up-down"></i> Expand All';
  });

  // Reset career path
  restartWizardBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset your career configurations? Your progress tracking will be permanently cleared.")) {
      // Clear storage
      localStorage.removeItem("pathcraft_active_roadmap");
      localStorage.removeItem("pathcraft_completed_days");
      localStorage.removeItem("pathcraft_acquired_skills");
      
      activeRoadmap = null;
      completedDays = [];
      acquiredSkills = [];
      
      // Reset chatbot feed
      chatFeed.innerHTML = `
        <div class="chat-message assistant">
          <p>Hello! I am your AI career coach. Congratulations on launching your roadmap objectives!</p>
          <p>Feel free to ask me any question about your curriculum, daily tasks, or how to tackle the portfolio projects.</p>
        </div>
      `;

      // Back to wizard wizard
      dashboardContainer.classList.remove("active");
      wizardContainer.style.display = "flex";
      currentStep = 1;
      updateWizardUI();
    }
  });

  // ==========================================
  // CHAT COACH HANDLERS
  // ==========================================

  sendChatBtn.addEventListener("click", () => {
    triggerUserQuestion();
  });

  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      triggerUserQuestion();
    }
  });

  async function triggerUserQuestion() {
    const question = chatInput.value.trim();
    if (!question || !activeRoadmap) return;

    // Clear input
    chatInput.value = "";

    // Append user bubble
    appendMessageBubble("user", question);

    // Append thinking indicator
    const thinkingBubble = document.createElement("div");
    thinkingBubble.className = "chat-message assistant text-muted";
    thinkingBubble.innerHTML = `<span><i class="fa-solid fa-spinner fa-spin"></i> Coach is evaluating...</span>`;
    chatFeed.appendChild(thinkingBubble);
    scrollChat();

    try {
      const response = await askAICoach(question, activeRoadmap);
      
      // Remove thinking indicator safely
      thinkingBubble.remove();

      // Append real answer bubble
      appendMessageBubble("assistant", response.text);
    } catch (error) {
      thinkingBubble.remove();
      appendMessageBubble("assistant", "Sorry! I encountered a network buffer while formulating your answer. Please try again.");
    }
  }

  function appendMessageBubble(sender, text) {
    const bubble = document.createElement("div");
    bubble.className = `chat-message ${sender}`;
    
    // Markdown parse minimal helper
    let formattedText = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.06);padding:2px 4px;border-radius:4px;">$1</code>');
      
    // Split into lines to parse lists and paragraphs robustly
    const lines = formattedText.split(/\r?\n/);
    let inList = false;
    let rebuiltText = "";
    
    // Check if there is any list item anywhere in the response text
    const hasList = lines.some(line => {
      const trimmed = line.trim();
      return trimmed.startsWith("- ") || trimmed.startsWith("* ");
    });

    if (hasList) {
      lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          if (!inList) {
            rebuiltText += "<ul>";
            inList = true;
          }
          rebuiltText += `<li>${trimmed.substring(2)}</li>`;
        } else if (trimmed === "") {
          // Skip empty lines to prevent visual gaps or breaking the active list layout
        } else {
          if (inList) {
            rebuiltText += "</ul>";
            inList = false;
          }
          rebuiltText += `<p>${line}</p>`;
        }
      });
      if (inList) rebuiltText += "</ul>";
      formattedText = rebuiltText;
    } else {
      // Normal paragraph split
      formattedText = formattedText.split("\n\n").join("</p><p>").split("\n").join("<br>");
      formattedText = `<p>${formattedText}</p>`;
    }

    bubble.innerHTML = formattedText;
    chatFeed.appendChild(bubble);
    scrollChat();
  }

  function scrollChat() {
    chatFeed.scrollTop = chatFeed.scrollHeight;
  }

  // ==========================================
  // PERSISTENCE STORAGE
  // ==========================================

  function saveCurrentState() {
    if (!activeRoadmap) return;
    localStorage.setItem("pathcraft_active_roadmap", JSON.stringify(activeRoadmap));
    localStorage.setItem("pathcraft_completed_days", JSON.stringify(completedDays));
    localStorage.setItem("pathcraft_acquired_skills", JSON.stringify(acquiredSkills));
  }

  function loadSavedState() {
    const savedRoadmap = localStorage.getItem("pathcraft_active_roadmap");
    if (!savedRoadmap) return;

    try {
      activeRoadmap = JSON.parse(savedRoadmap);
      
      const savedCompletedDays = localStorage.getItem("pathcraft_completed_days");
      completedDays = savedCompletedDays ? JSON.parse(savedCompletedDays) : [];
      
      const savedAcquiredSkills = localStorage.getItem("pathcraft_acquired_skills");
      acquiredSkills = savedAcquiredSkills ? JSON.parse(savedAcquiredSkills) : [];

      renderDashboard();

      // Go directly to Dashboard, hide wizard
      wizardContainer.style.display = "none";
      dashboardContainer.classList.add("active");
    } catch (error) {
      console.error("Failed to load saved career path settings:", error);
    }
  }

  // ==========================================
  // AI ASSIST RESOURCE HUB LOGIC
  // ==========================================

  function renderAssistTags() {
    if (!activeRoadmap || !activeRoadmap.skills) return;

    assistConceptTags.innerHTML = "";

    activeRoadmap.skills.forEach((skill, idx) => {
      const tag = document.createElement("div");
      tag.className = "concept-tag";
      tag.innerText = skill.name;
      
      tag.addEventListener("click", () => {
        document.querySelectorAll(".concept-tag").forEach(t => t.classList.remove("active"));
        tag.classList.add("active");
        
        triggerAssistSearch(skill.name);
      });

      assistConceptTags.appendChild(tag);

      // Auto-trigger the first tag immediately on load
      if (idx === 0) {
        tag.classList.add("active");
        triggerAssistSearch(skill.name);
      }
    });
  }

  // Custom Search Handler listeners
  searchAssistBtn.addEventListener("click", () => {
    triggerCustomAssistSearch();
  });

  assistQueryInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      triggerCustomAssistSearch();
    }
  });

  function triggerCustomAssistSearch() {
    const query = assistQueryInput.value.trim();
    if (!query) return;
    
    document.querySelectorAll(".concept-tag").forEach(t => t.classList.remove("active"));
    triggerAssistSearch(query);
  }

  async function triggerAssistSearch(concept) {
    if (!activeRoadmap) return;

    // Show loading spinner
    assistResultsSub.innerText = `AI Resource Auto-Suggestions for "${concept}"`;
    assistLoader.style.display = "block";
    assistContent.style.display = "none";

    try {
      const resources = await getAIResourceSuggestions(concept, activeRoadmap.title);
      
      // Clear results containers
      docLinksContainer.innerHTML = "";
      videoLinksContainer.innerHTML = "";

      // 1. Render Docs & Cheatsheets with high-fidelity dynamic icons and whyRecommended reviews
      if (resources.docs && resources.docs.length > 0) {
        resources.docs.forEach(doc => {
          const docCard = document.createElement("a");
          docCard.className = "resource-link-card";
          docCard.href = doc.url;
          docCard.target = "_blank";
          
          let docIcon = "fa-solid fa-globe";
          const titleLower = doc.title.toLowerCase();
          const urlLower = doc.url.toLowerCase();
          
          if (titleLower.includes("cheat") || titleLower.includes("sheet") || urlLower.includes("cheat")) {
            docIcon = "fa-regular fa-note-sticky";
          } else if (titleLower.includes("pdf") || urlLower.includes(".pdf")) {
            docIcon = "fa-solid fa-file-pdf";
          } else if (titleLower.includes("tutorial") || titleLower.includes("course")) {
            docIcon = "fa-solid fa-graduation-cap";
          } else if (titleLower.includes("doc") || titleLower.includes("reference") || urlLower.includes("docs")) {
            docIcon = "fa-solid fa-book";
          }
          
          docCard.innerHTML = `
            <i class="${docIcon}"></i>
            <div class="resource-link-info">
              <span class="resource-link-title">${doc.title}</span>
              <span class="resource-link-desc">${doc.description}</span>
              ${doc.whyRecommended ? `<span class="resource-why-recommended"><i class="fa-solid fa-circle-info" style="color: var(--accent-cyan); font-size: 11px;"></i> <strong>AI Review:</strong> ${doc.whyRecommended}</span>` : ''}
            </div>
          `;
          docLinksContainer.appendChild(docCard);
        });
      } else {
        docLinksContainer.innerHTML = `<p style="font-size: 13px; color: var(--text-muted);">No documentation cards found.</p>`;
      }

      // 2. Render YouTube Video Recommendations with absolute stable search redirections
      if (resources.videos && resources.videos.length > 0) {
        resources.videos.forEach(video => {
          const videoCard = document.createElement("a");
          videoCard.className = "video-card";
          
          // Re-route hallucinated watch URLs to 100% reliable, search queries
          const videoUrl = video.url.includes("results?search_query") 
            ? video.url 
            : `https://www.youtube.com/results?search_query=${encodeURIComponent(video.channel + " " + video.title)}`;
          
          videoCard.href = videoUrl;
          videoCard.target = "_blank";
          
          videoCard.innerHTML = `
            <div class="video-thumbnail-placeholder">
              <i class="fa-solid fa-play"></i>
            </div>
            <div class="video-info">
              <span class="video-title">${video.title}</span>
              <span class="video-channel"><i class="fa-brands fa-youtube" style="color:#ff0000;"></i> ${video.channel}</span>
              ${video.whyRecommended ? `<span class="video-why-recommended"><i class="fa-solid fa-wand-magic-sparkles" style="color: var(--secondary-glow); font-size: 11px;"></i> <strong>AI Review:</strong> ${video.whyRecommended}</span>` : ''}
            </div>
          `;
          videoLinksContainer.appendChild(videoCard);
        });
      } else {
        videoLinksContainer.innerHTML = `<p style="font-size: 13px; color: var(--text-muted);">No video suggestions found.</p>`;
      }

      // Hide loading, show content
      assistLoader.style.display = "none";
      assistContent.style.display = "block";
    } catch (error) {
      console.error("Failed to load suggestions:", error);
      assistLoader.style.display = "none";
      assistResultsSub.innerText = "Error loading resource suggestions. Please check your configurations.";
    }
  }

  // ==========================================
  // LEETCODE/GITHUB LEARNING HEATMAP
  // ==========================================
  function renderHeatmap() {
    if (!activeRoadmap) return;

    const heatmapGrid = document.getElementById("heatmapGrid");
    if (!heatmapGrid) return;

    heatmapGrid.innerHTML = "";

    // Flat list of all days in the roadmap (Day 1 to 30)
    const allDays = [];
    activeRoadmap.weeks.forEach(week => {
      week.days.forEach(day => {
        allDays.push({
          dayNum: day.day,
          title: day.title,
          weekNum: week.weekNum
        });
      });
    });

    // Sort by day number ascending
    allDays.sort((a, b) => a.dayNum - b.dayNum);

    allDays.forEach(dayInfo => {
      const cell = document.createElement("div");
      const isCompleted = completedDays.includes(dayInfo.dayNum);
      
      // Determine green heat level based on week difficulty progression
      let level = 0;
      if (isCompleted) {
        if (dayInfo.weekNum === 1) level = 1;
        else if (dayInfo.weekNum === 2) level = 2;
        else if (dayInfo.weekNum === 3) level = 3;
        else level = 4;
      }

      cell.className = `heatmap-cell level-${level}`;
      
      // Dynamic tooltip text
      const statusText = isCompleted ? "Completed" : "Not Completed";
      cell.setAttribute("data-tooltip", `Day ${dayInfo.dayNum}: ${dayInfo.title} (${statusText})`);
      cell.setAttribute("data-day", dayInfo.dayNum);

      // Interactive Click: Routes straight to Timeline tab and expands / scrolls to the correct week!
      cell.addEventListener("click", () => {
        const timelineNav = document.querySelector('.nav-item[data-tab="timeline"]');
        if (timelineNav) {
          timelineNav.click();
          
          setTimeout(() => {
            const weekCards = document.querySelectorAll(".week-card");
            weekCards.forEach((weekCard, wIdx) => {
              if (wIdx + 1 === dayInfo.weekNum) {
                // Expand week card if collapsed
                if (!weekCard.classList.contains("expanded")) {
                  const header = weekCard.querySelector(".week-header");
                  if (header) header.click();
                }
                // Scroll week card into view
                weekCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            });
          }, 150);
        }
      });

      heatmapGrid.appendChild(cell);
    });
  }

});
