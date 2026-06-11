/**
 * PathCraft AI - Claude Messages API Resilient Connector (Multi-Agent Fallback Chain)
 * Manages secure communication with the Anthropic Claude API using a resilient
 * chain of model agents routed through corsproxy.io to bypass browser CORS constraints.
 */

/**
 * Returns saved Claude API Key from localStorage
 */
function getApiKey() {
  const engine = getEngineType();
  if (engine === "claude") {
    return localStorage.getItem("pathcraft_claude_api_key") || "";
  } else if (engine === "gemini") {
    return localStorage.getItem("pathcraft_gemini_api_key") || "";
  } else if (engine === "llama") {
    return localStorage.getItem("pathcraft_llama_api_key") || "";
  } else if (engine === "groq") {
    return localStorage.getItem("pathcraft_groq_api_key") || "";
  }
  return "";
}

/**
 * Saves API Key to localStorage (Backwards compatibility fallback)
 */
function saveApiKey(key) {
  const engine = getEngineType();
  if (engine === "claude") {
    localStorage.setItem("pathcraft_claude_api_key", key.trim());
  } else if (engine === "gemini") {
    localStorage.setItem("pathcraft_gemini_api_key", key.trim());
  } else if (engine === "llama") {
    localStorage.setItem("pathcraft_llama_api_key", key.trim());
  } else if (engine === "groq") {
    localStorage.setItem("pathcraft_groq_api_key", key.trim());
  }
}

/**
 * Detects the active API engine based on saved key format
 */
function getEngineType() {
  return localStorage.getItem("pathcraft_active_engine") || "offline";
}

/**
 * Verifies if any valid API Key (Claude, Gemini, or Llama) is set and active
 */
function hasApiKey() {
  const engine = getEngineType();
  if (engine === "claude") {
    const key = localStorage.getItem("pathcraft_claude_api_key") || "";
    return key.length > 5;
  } else if (engine === "gemini") {
    const key = localStorage.getItem("pathcraft_gemini_api_key") || "";
    return key.length > 5;
  } else if (engine === "llama") {
    const key = localStorage.getItem("pathcraft_llama_api_key") || "";
    return key.length > 5;
  } else if (engine === "groq") {
    const key = localStorage.getItem("pathcraft_groq_api_key") || "";
    return key.length > 5;
  }
  return false;
}

/**
 * Centralized, highly resilient fetch wrapper that automatically cycles through a chain
 * of Anthropic Claude model agents. It uses the official direct CORS bypass header,
 * with a reliable public CORS proxy as a fallback if the direct fetch is blocked.
 */
async function callClaudeAPI(systemPrompt, userPrompt) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("No Claude API key configured. Please add one in settings.");
  }

  // Model chain to try in sequence
  const modelsToTry = [
    "claude-3-5-sonnet-20241022", // Primary (Highest intelligence, superior reasoning)
    "claude-3-5-haiku-20241022",  // Secondary (High-speed, extremely fast)
    "claude-3-opus-20240229"      // Deep intelligence fallback
  ];

  let lastError = null;

  for (const model of modelsToTry) {
    const targetUrl = "https://api.anthropic.com/v1/messages";
    
    const requestBody = {
      model: model,
      max_tokens: 4000,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: userPrompt
        }
      ]
    };

    // First: Attempt a Direct client-side CORS fetch using Anthropic's official browser bypass header
    try {
      console.log(`PathCraft AI: Attempting direct Claude request with model: ${model}`);
      const response = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify(requestBody)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.content && data.content.length > 0) {
          console.log(`PathCraft AI: Successful response received directly from Claude: ${model}`);
          return { data, successfulModel: model };
        }
      }
      
      const errorText = await response.text();
      console.warn(`PathCraft AI: Direct Claude request for ${model} failed with status ${response.status}: ${errorText}`);
      
      // If it's a fatal credentials/quota/bad request issue, throw immediately to prevent redundant loops
      if (response.status === 401 || response.status === 403 || response.status === 400) {
        throw new Error(`API Error (${response.status}): ${errorText}`);
      }
      
      lastError = new Error(`API Error (${response.status}): ${errorText}`);
    } catch (err) {
      // If it's a fatal API-level error bubbled up, throw it
      if (err.message && err.message.includes("API Error")) {
        throw err;
      }

      console.warn(`PathCraft AI: Direct connection to Claude ${model} failed (CORS or network issues). Retrying via CORS proxy...`, err);

      // Second: Fallback to routing through corsproxy.io in case of network/CORS blockages
      try {
        const proxyUrl = `https://corsproxy.io/?` + encodeURIComponent(targetUrl);
        const response = await fetch(proxyUrl, {
          method: "POST",
          headers: {
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
            "content-type": "application/json"
          },
          body: JSON.stringify(requestBody)
        });

        if (response.ok) {
          const data = await response.json();
          if (data.content && data.content.length > 0) {
            console.log(`PathCraft AI: Successful response received via CORS proxy from Claude: ${model}`);
            return { data, successfulModel: model };
          }
        }
        
        const errorText = await response.text();
        console.warn(`PathCraft AI: CORS proxy request for ${model} failed with status ${response.status}: ${errorText}`);
        
        if (response.status === 401 || response.status === 403 || response.status === 400) {
          throw new Error(`API Error (${response.status}): ${errorText}`);
        }
        lastError = new Error(`Proxy API Error (${response.status}): ${errorText}`);
      } catch (proxyErr) {
        if (proxyErr.message && proxyErr.message.includes("API Error")) {
          throw proxyErr;
        }
        console.error(`PathCraft AI: Proxy fallback fetch failed for model ${model}:`, proxyErr);
        lastError = proxyErr;
      }
    }
  }

  throw lastError || new Error("All Claude model agents failed to respond.");
}

/**
 * Centralized Gemini API fetch wrapper utilizing standard Google endpoints
 * Supports both legacy AIza keys (query param) and new AQ. keys (header auth)
 */
async function callGeminiAPI(systemPrompt, userPrompt) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("No Gemini API key configured. Please add one in settings.");
  }

  const models = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-pro"];
  let lastError = null;

  for (const model of models) {
    // Try v1beta with x-goog-api-key header (for new AQ. format keys)
    try {
      console.log(`PathCraft AI: Trying Gemini ${model} (v1beta) via x-goog-api-key header`);
      const url1 = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const res1 = await fetch(url1, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userPrompt }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });
      if (res1.ok) {
        const data = await res1.json();
        if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
          console.log(`PathCraft AI: SUCCESS via x-goog-api-key header with ${model}`);
          return { text: data.candidates[0].content.parts[0].text, successfulModel: model };
        }
      }
      const err1 = await res1.text();
      console.warn(`PathCraft AI: ${model} via header → ${res1.status}: ${err1.substring(0, 150)}`);
      lastError = new Error(`API Error (${res1.status})`);
    } catch (e) {
      console.warn(`PathCraft AI: Network error for ${model} via header:`, e.message);
      lastError = e;
    }

    // Try v1beta with query parameter (for legacy AIza keys)
    try {
      console.log(`PathCraft AI: Trying Gemini ${model} (v1beta) via query param`);
      const url2 = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const res2 = await fetch(url2, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userPrompt }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });
      if (res2.ok) {
        const data = await res2.json();
        if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
          console.log(`PathCraft AI: SUCCESS via query param with ${model}`);
          return { text: data.candidates[0].content.parts[0].text, successfulModel: model };
        }
      }
      const err2 = await res2.text();
      console.warn(`PathCraft AI: ${model} via query → ${res2.status}: ${err2.substring(0, 150)}`);
      lastError = new Error(`API Error (${res2.status})`);
    } catch (e) {
      console.warn(`PathCraft AI: Network error for ${model} via query:`, e.message);
      lastError = e;
    }
  }

  throw lastError || new Error("All Gemini model agents failed to respond.");
}

/**
 * Centralized Meta Llama 4 API fetch wrapper utilizing OpenRouter endpoints
 */
async function callLlamaAPI(systemPrompt, userPrompt) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("No Llama (OpenRouter) API key configured. Please add one in settings.");
  }

  const targetUrl = "https://openrouter.ai/api/v1/chat/completions";
  
  const requestBody = {
    model: "meta/llama-4-maverick-17b-128e-instruct",
    messages: [
      {
        role: "system",
        content: systemPrompt
      },
      {
        role: "user",
        content: userPrompt
      }
    ]
  };

  try {
    console.log("PathCraft AI: Attempting Llama 4 Maverick request...");
    const response = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin || "https://pathcraft-ai.vercel.app",
        "X-Title": "PathCraft AI"
      },
      body: JSON.stringify(requestBody)
    });

    if (response.ok) {
      const data = await response.json();
      if (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
        console.log("PathCraft AI: Successful response received from Llama 4 Maverick!");
        return { text: data.choices[0].message.content, successfulModel: "llama-4-maverick-17b-128e-instruct" };
      }
    }

    const errorText = await response.text();
    console.warn(`PathCraft AI: Llama 4 Maverick failed with status ${response.status}: ${errorText}`);
    
    if (response.status === 400 || response.status === 403 || response.status === 401) {
      throw new Error(`API Error (${response.status}): ${errorText}`);
    }
    
    throw new Error(`API Error (${response.status}): ${errorText}`);
  } catch (err) {
    if (err.message && err.message.includes("API Error")) {
      throw err;
    }
    console.error("PathCraft AI: Fetch connection to Llama 4 Maverick failed:", err);
    throw err;
  }
}

/**
 * Centralized Groq API fetch wrapper utilizing standard Groq REST endpoints via CORS proxy
 */
async function callGroqAPI(systemPrompt, userPrompt) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("No Groq API key configured. Please add one in settings.");
  }

  // Route through corsproxy.io since Groq does not support client-side browser CORS fetches directly
  const targetUrl = "https://api.groq.com/openai/v1/chat/completions";
  const proxyUrl = `https://corsproxy.io/?` + encodeURIComponent(targetUrl);
  
  const requestBody = {
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: systemPrompt
      },
      {
        role: "user",
        content: userPrompt
      }
    ]
  };

  try {
    console.log("PathCraft AI: Attempting Groq Llama 3.3 request via CORS proxy...");
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (response.ok) {
      const data = await response.json();
      if (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
        console.log("PathCraft AI: Successful response received from Groq Llama 3.3!");
        return { text: data.choices[0].message.content, successfulModel: "llama-3.3-70b-versatile" };
      }
    }

    const errorText = await response.text();
    console.warn(`PathCraft AI: Groq failed with status ${response.status}: ${errorText}`);
    
    if (response.status === 400 || response.status === 403 || response.status === 401) {
      throw new Error(`API Error (${response.status}): ${errorText}`);
    }
    
    throw new Error(`API Error (${response.status}): ${errorText}`);
  } catch (err) {
    if (err.message && err.message.includes("API Error")) {
      throw err;
    }
    console.error("PathCraft AI: Fetch connection to Groq failed:", err);
    throw err;
  }
}

/**
 * Sanitizes AI's text output to extract clean, parseable JSON objects
 */
function cleanJSONText(text) {
  let cleaned = text.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```[a-zA-Z]*/, "").replace(/```$/, "").trim();
  }
  return cleaned;
}

/**
 * Generates custom structured roadmap via Claude API
 */
async function generateAIPortfolioRoadmap(background, targetCareer, pace) {
  const systemPrompt = `You are a brilliant career coach and world-class expert senior tech lead.
Your task is to generate a highly detailed, personalized, and action-oriented 30-day career roadmap for a student.

YOU MUST respond with a JSON object that strictly adheres to the requested schema. Do not output any markup, explanatory text, or code fences outside of the JSON. Return strictly valid, clean JSON.

SCHEMA FORMAT:
{
  "title": "Roadmap Title",
  "description": "Comprehensive description of path",
  "salaryTrend": "1-3 words max salary description",
  "marketDemand": "1-3 words max demand description",
  "difficulty": "Beginner Friendly / Intermediate / Advanced",
  "skills": [
    { "name": "Skill Name", "category": "Frontend/Backend/Math/etc" }
  ],
  "weeks": [
    {
      "weekNum": 1,
      "title": "Week Focus Title",
      "description": "Week overview summary",
      "days": [
        { "day": 1, "title": "Day Topic", "task": "Actionable study task description", "resources": "Study site reference name" }
      ]
    }
  ],
  "projects": [
    { "difficulty": "Beginner/Intermediate/Advanced", "title": "Project Title", "techStack": ["Stack1", "Stack2"], "summary": "Detailed summary", "steps": ["Step 1", "Step 2"] }
  ],
  "interviewPrep": {
    "weeklyFocus": ["Focus 1", "Focus 2"],
    "qna": [
      { "question": "Technical question", "answer": "Detailed answer" }
    ],
    "flashcards": [
      { "term": "Technical Term", "definition": "Term Definition" }
    ]
  }
}`;

  const userPrompt = `Generate a customized 30-day roadmap for:
- Student Current Background/Year: ${background}
- Target Career/Role: ${targetCareer}
- Daily Learning Pace: ${pace}

RULES:
1. Provide a comprehensive weekly breakdown for exactly 4 weeks (30 days total).
2. The learning steps must be actionable, specific, and realistic for a ${pace} learner.
3. Suggest 3 portfolio-worthy projects (one Beginner, one Intermediate, and one Advanced) tailored to their target career and profile. Provide step-by-step implementation details.
4. Suggest a targeted interview preparation plan, including weekly focuses, mock interview Q&As, and flashcard terms.
5. Provide specific, real-world educational resources (names of documentation, tutorials, or sites) for every daily task.
6. Keep the 'salaryTrend' (e.g., '$85k - $150k/yr') and 'marketDemand' (e.g., 'High' or 'Critical') fields extremely short and punchy (1-4 words max). Do NOT write full sentences, explanations, or paragraphs for these two fields.`;

  const engine = getEngineType();
  try {
    let rawText = "";
    let successfulModel = "";

    if (engine === "claude") {
      const result = await callClaudeAPI(systemPrompt, userPrompt);
      rawText = result.data.content[0].text;
      successfulModel = result.successfulModel;
    } else if (engine === "gemini") {
      const result = await callGeminiAPI(systemPrompt, userPrompt);
      rawText = result.text;
      successfulModel = result.successfulModel;
    } else if (engine === "llama") {
      const result = await callLlamaAPI(systemPrompt, userPrompt);
      rawText = result.text;
      successfulModel = result.successfulModel;
    } else if (engine === "groq") {
      const result = await callGroqAPI(systemPrompt, userPrompt);
      rawText = result.text;
      successfulModel = result.successfulModel;
    }

    const rawJsonText = cleanJSONText(rawText);
    const parsedData = JSON.parse(rawJsonText);
    
    // Add additional structural markers for compatibility
    parsedData.hourRequirement = pace === "slow" ? "1-2 hours/day" : pace === "intense" ? "5+ hours/day" : "3 hours/day";
    parsedData.activeModelAgent = successfulModel;
    
    return parsedData;
  } catch (error) {
    console.error(`PathCraft AI: Dual engine failed to generate roadmap with ${engine}:`, error);
    throw error;
  }
}

/**
 * Context-aware offline fallback response when quota is exceeded or network is down
 */
function getOfflineCoachResponse(question, roadmapContext) {
  const query = question.toLowerCase();
  const track = roadmapContext.title || "your chosen tech path";
  const bg = roadmapContext.studentBackground || "student";
  
  let responseText = "";

  if (query.includes("project") || query.includes("portfolio") || query.includes("milestone") || query.includes("build")) {
    responseText = `[Offline / Quota Mode Active]
    
Hello! Even though our live AI servers are at maximum capacity right now, I am here as your offline career mentor to guide you through your **portfolio projects** on the **${track}** path!

Here is my direct advice on how to build and present your projects successfully as a **${bg}**:
* **Focus on clean structure first**: Don't build too many features at once. Build the core functionality first (the Minimum Viable Product) and make sure it has absolute logic and no bugs.
* **Write a professional README**: Add a gorgeous title, high-fidelity screenshots/GIFs of your application, installation commands, clean architectural maps, and specific links to your hosted version.
* **Deploy it immediately**: Use free platforms like Vercel or Netlify for frontends, and Render, Supabase, or Railway for backends/databases. A working, clickable link makes your profile 10x more competitive to hiring recruiters!
* **Code quality**: Push clean, modular code to GitHub. Add descriptive commit messages and break functions into small, reusable modules.

Do you have a specific project milestone or tech stack issue you'd like to troubleshoot? Ask away and I'll do my best to help you offline!`;
  } else if (query.includes("react") || query.includes("vue") || query.includes("frontend") || query.includes("html") || query.includes("css") || query.includes("js") || query.includes("javascript")) {
    responseText = `[Offline / Quota Mode Active]
    
Great question! Since we are in local offline mode, I've compiled my best senior frontend engineering guidelines for your **${track}** curriculum:
* **Layouts**: Make sure you master Flexbox and CSS Grid. They are the baseline foundations for building professional, responsive layouts that adapt beautifully to all desktop and mobile devices.
* **State Management in React**: Keep states localized. Do not lift states up unless it is absolutely necessary. Use React Context or custom hooks to handle global variables (like theme, users, bookmarks) instead of prop drilling.
* **Avoid unnecessary re-renders**: Ensure your useEffect hooks have specific dependency arrays. Clean up any active timers, web sockets, or fetch calls within return functions inside useEffects.
* **Accessibility & SEO**: Write clean, semantic HTML5 elements (header, nav, main, section, footer) instead of nesting infinite generic divs. This improves search engine crawl scores and readability.

Keep practicing code daily, building small responsive pages to build muscle memory!`;
  } else if (query.includes("sql") || query.includes("database") || query.includes("postgres") || query.includes("mongodb") || query.includes("schema") || query.includes("backend")) {
    responseText = `[Offline / Quota Mode Active]
    
Let's talk backend systems and database engineering for **${track}**! As your local career advisor, here are my core recommendations:
* **Relational (PostgreSQL/MySQL) vs NoSQL (MongoDB)**: Use relational databases if you have complex data correlations, foreign keys, or strict transaction requirements (ACID compliance). Use NoSQL databases if your records are document-centric, highly dynamic, and require high-speed writing with horizontal scalability.
* **Indexes**: Always create index fields for columns that are queried frequently (like emails, search keys, categories). This reduces search overhead from full table scans to rapid index lookups.
* **ORM vs Raw SQL**: Learning raw SQL is a must. Once you understand querying principles, leverage ORMs (like Mongoose for Mongo, or Prisma/Sequelize for Postgres) to accelerate development and prevent SQL injections.
* **Security**: Hash user passwords utilizing bcrypt before saving them, and secure private routes by validating JSON Web Tokens (JWT) in express request headers.

Let me know if you need specific schema advice or database configurations!`;
  } else if (query.includes("git") || query.includes("github") || query.includes("branch") || query.includes("version")) {
    responseText = `[Offline / Quota Mode Active]
    
Version control is a critical industry tool! Here are standard developer Git routines to practice locally:
* **Commit Often, Commit Small**: Make small, frequent commits that focus on a single completed task or bug fix. This makes tracking down bugs and rolling back code extremely easy.
* **Feature Branching**: Never push code directly to your main/master branch. Create a feature branch first (\`git checkout -b feature/login\`), commit changes there, and then open a Pull Request (PR) on GitHub.
* **Resolving Conflicts**: If Git reports merge conflicts, open the files locally to review the incoming code alongside your current updates. Select the correct lines, commit, and then merge.
* **Interactive Profile**: Pin your 3 best repositories to your GitHub homepage. Create an elegant, glowing personal profile README showcasing your tech stack badges and active learning metrics.

Practice these steps on all your projects, and you will work like a professional engineer!`;
  } else if (query.includes("interview") || query.includes("job") || query.includes("resume") || query.includes("land") || query.includes("apply")) {
    responseText = `[Offline / Quota Mode Active]
    
Landing your dream role is our ultimate objective on this **${track}** path! Here is how to prepare and stand out as a **${bg}**:
* **Syllabus Practice**: Review our interactive interview flashcards in the "Prep Vault" tab daily. Master scopes, DOM rendering, SQL window functions, or statistical bias-variance tradeoffs.
* **STAR Method for Behaviorals**: Frame your project obstacles and team collaborations using: **S**ituation, **T**ask, **A**ction, **R**esult. This structures your stories professionally.
* **Visual Resume**: Place your portfolio links, active GitHub link, and contact details at the very top. Focus on specific technical outcomes (e.g. "Optimized API load times by 40% using cache headers") rather than simple responsibilities.
* **Cold Outreach**: Reach out to engineering leads or recruiters on LinkedIn. Send a short, custom note showing your custom 30-day roadmap, your active portfolio projects, and your absolute enthusiasm to learn!

Keep pushing forward—your consistency in learning is what will set you apart from other applicants!`;
  } else if (query.includes("study") || query.includes("learn") || query.includes("pace") || query.includes("day") || query.includes("week") || query.includes("hour")) {
    responseText = `[Offline / Quota Mode Active]
    
Consistency is the single most powerful factor in mastering **${track}**! As a **${bg}**, here is my advice on maintaining your learning rhythm:
* **Micro-Habits**: It is much better to study for 1 hour every single day than to cram 7 hours in a single weekend. Daily coding builds neural pathways and solidifies syntax logic.
* **Track Your Progress**: Go to the "30-Day Timeline" tab and check off your completed days! This lights up the LeetCode activity heatmap, giving you a beautiful visual record of your hard work.
* **Rest & Reflect**: Take brief breaks. If you encounter a bug, step away for a few minutes. Many developers solve complex issues while taking a short walk!
* **Active Recall**: Don't just read tutorials. Write the code yourself, modify parameters, break the layout, and fix it. Active troubleshooting is how real learning happens.

You are making excellent progress. Stick to your daily tasks, and let's complete this 30-day journey together!`;
  } else {
    responseText = `[Offline / Quota Mode Active]
    
Hello! I am your offline career coach. Even though our live AI servers are currently at maximum capacity (Quota Mode), I am fully configured locally to mentor you on your **${track}** journey!

As a **${bg}**, you have structured a powerful curriculum. Here are 3 key habits to excel on this path:
1. **Stick to the Daily Syllabus**: Check off your daily learning milestones in the **30-Day Timeline** tab. Each checked-off day lights up your LeetCode-style activity heatmap!
2. **Review Core Concepts**: Go to the **Skill Matrix** tab and click competent topics to track your technical breadth and master individual categories.
3. **Build Dynamic Portfolio Assets**: Dive into the **Project Arena** and focus on building projects with clean responsive interfaces, hosted live links, and tidy version control histories.

Feel free to ask me any question about HTML/CSS layouts, JavaScript states, database structures, Git workflows, or job interviews, and I will give you my best offline guidance!`;
  }

  return { text: responseText };
}

/**
 * Ask a free-form follow-up question to the AI Coach
 */
async function askAICoach(question, roadmapContext) {
  const engine = getEngineType();
  if (engine === "offline") {
    return getOfflineCoachResponse(question, roadmapContext);
  }

  const systemPrompt = `You are a helpful, encouraging tech career coach.
You are helping a student who generated a 30-day roadmap for: "${roadmapContext.title}".
Student profile background: "${roadmapContext.studentBackground}".
Target Career: "${roadmapContext.targetCareer}".

Provide a concise, direct, and actionable answer (maximum 3 paragraphs). Use bullet points and bold styling in markdown format where appropriate to make it highly readable. Keep the tone encouraging but professional.`;

  const userPrompt = `The student has a question: "${question}"`;

  try {
    if (engine === "claude") {
      const result = await callClaudeAPI(systemPrompt, userPrompt);
      return {
        text: result.data.content[0].text
      };
    } else if (engine === "gemini") {
      const result = await callGeminiAPI(systemPrompt, userPrompt);
      return {
        text: result.text
      };
    } else if (engine === "llama") {
      const result = await callLlamaAPI(systemPrompt, userPrompt);
      return {
        text: result.text
      };
    } else if (engine === "groq") {
      const result = await callGroqAPI(systemPrompt, userPrompt);
      return {
        text: result.text
      };
    }
  } catch (error) {
    console.error(`PathCraft AI: Dual engine chatbot failed with ${engine}, using local fallback:`, error);
    const offlineResponse = getOfflineCoachResponse(question, roadmapContext);
    offlineResponse.text = `⚠️ **Note:** Your ${engine.charAt(0).toUpperCase() + engine.slice(1)} API key may be invalid or the service is temporarily unavailable. Showing offline response instead. You can update your key in Settings (⚙️).\n\n` + offlineResponse.text;
    return offlineResponse;
  }
}

/**
 * Fetches structured resource recommendations (docs, cheatsheets, and YouTube recommendations) for a concept.
 */
async function getAIResourceSuggestions(concept, roadmapTitle) {
  const engine = getEngineType();
  if (engine === "offline") {
    return getOfflineResourcePacket(concept);
  }

  const systemPrompt = `You are a world-class educational technology coordinator and learning architect.
Your task is to recommend high-quality learning resources for the following technical concept.

YOU MUST respond with a JSON object that strictly adheres to the requested schema. Do not output any markup, explanatory text, or code fences outside of the JSON. Return strictly valid, clean JSON.

SCHEMA FORMAT:
{
  "docs": [
    { "title": "Reference Guide Title", "description": "Quick description", "url": "stable reference url", "whyRecommended": "Why this is community recommended" }
  ],
  "videos": [
    { "title": "Video Guide Title", "channel": "Channel Name", "url": "YouTube results search query url", "whyRecommended": "Why this is community recommended" }
  ]
}`;

  const userPrompt = `Recommend resources for:
CONCEPT: "${concept}"
ROADMAP CONTEXT: "${roadmapTitle}"

YOU MUST recommend:
1. 2 to 3 official documentation pages or reference cheat sheets with realistic, stable URLs (like MDN, DevDocs, GitGuides, PyTorch Docs).
2. 2 high-quality YouTube video suggestions. For each video, specify the exact title and channel. Include a valid results search URL ('https://www.youtube.com/results?search_query=...').
3. A 'whyRecommended' field for every single resource analyzing its quality and reviews.`;

  try {
    let rawText = "";
    if (engine === "claude") {
      const result = await callClaudeAPI(systemPrompt, userPrompt);
      rawText = result.data.content[0].text;
    } else if (engine === "gemini") {
      const result = await callGeminiAPI(systemPrompt, userPrompt);
      rawText = result.text;
    } else if (engine === "llama") {
      const result = await callLlamaAPI(systemPrompt, userPrompt);
      rawText = result.text;
    } else if (engine === "groq") {
      const result = await callGroqAPI(systemPrompt, userPrompt);
      rawText = result.text;
    }
    const rawJsonText = cleanJSONText(rawText);
    return JSON.parse(rawJsonText);
  } catch (error) {
    console.error(`PathCraft AI: Dual engine Resource query failed with ${engine}, using offline backup:`, error);
    return getOfflineResourcePacket(concept);
  }
}

/**
 * Returns highly curated resource arrays offline based on keyword matches with standard reviews
 */
function getOfflineResourcePacket(concept) {
  const query = concept.toLowerCase();
  
  let docs = [];
  let videos = [];
  
  if (query.includes("python")) {
    docs = [
      { title: "Official Python Tutorial", description: "The definitive guide for Python programming syntax and core libraries.", url: "https://docs.python.org/3/tutorial/", whyRecommended: "This is the absolute gold standard for accuracy. Maintained directly by the Python Software Foundation and updated for the latest releases." },
      { title: "Python Cheat Sheet (Comprehensive)", description: "Cheatography sheet detailing loops, lists, dicts, and functions.", url: "https://cheatography.com/davechild/cheat-sheets/python/", whyRecommended: "Highly popular quick-reference card that condenses intermediate scripting logic into a readable format. Perfect for rapid revision." }
    ];
    videos = [
      { title: "Python for Beginners - Full Course", channel: "Programming with Mosh", url: "https://www.youtube.com/results?search_query=Programming+with+Mosh+Python+for+Beginners", whyRecommended: "With over 30 million views, Mosh offers unmatched visual explanations, clean pacing, and hands-on exercises tailored specifically for new learners." },
      { title: "Python OOP Tutorials", channel: "Corey Schafer", url: "https://www.youtube.com/results?search_query=Corey+Schafer+Python+OOP", whyRecommended: "Corey Schafer is widely regarded by developers as the absolute best intermediate tutor. His series on object-oriented Python is deeply thorough and accurate." }
    ];
  } else if (query.includes("react")) {
    docs = [
      { title: "React Quick Start Guide", description: "Official documentation covering states, props, hooks, and elements.", url: "https://react.dev/reference/react", whyRecommended: "The newly rewritten React docs are fully modern, emphasizing functional components and React Hooks with live interactive code sandboxes." },
      { title: "React Hooks Cheat Sheet", description: "Visual reference for useState, useEffect, useContext, and custom hooks.", url: "https://react-cheatsheet.org/", whyRecommended: "A brilliant, visual breakdown of state lifecycles and state flow. Highly reviewed by React learners for quick lookup." }
    ];
    videos = [
      { title: "React JS Course for Beginners", channel: "The Net Ninja", url: "https://www.youtube.com/results?search_query=Net+Ninja+React+Course+for+Beginners", whyRecommended: "Shaun (Net Ninja) excels at modularizing complex single-page app architectures into micro-lessons. Highly reviewed for complete clarity." },
      { title: "React in 100 Seconds", channel: "Fireship", url: "https://www.youtube.com/results?search_query=Fireship+React+in+100+Seconds", whyRecommended: "Fireship is the community standard for high-speed, modern visual overviews. Excellent for understanding context, state, and rendering quickly." }
    ];
  } else if (query.includes("js") || query.includes("javascript")) {
    docs = [
      { title: "MDN JavaScript Hub", description: "Standard comprehensive manual for standard JavaScript ES6+ features.", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", whyRecommended: "Mozilla Developer Network (MDN) is the official web ecosystem manual. It is the most up-to-date and authoritative reference for JS APIs." },
      { title: "JavaScript.info Reference", description: "Deep-dive textbook covering async/await, DOM, and event loops.", url: "https://javascript.info/", whyRecommended: "Excellent sequential textbook layout that covers advanced topics (like event loops, hoisting, and prototypes) with deep technical accuracy." }
    ];
    videos = [
      { title: "JavaScript Full Tutorial for Beginners", channel: "SuperSimpleDev", url: "https://www.youtube.com/results?search_query=SuperSimpleDev+JavaScript", whyRecommended: "Highly reviewed beginner course offering visual graphics and practical coding projects that build solid baseline logic." },
      { title: "JavaScript Event Loop Explained", channel: "JSConf / Philip Roberts", url: "https://www.youtube.com/results?search_query=Philip+Roberts+Event+Loop+JSConf", whyRecommended: "This JSConf talk is a legendary, timeless masterpiece. It is universally cited as the absolute best explanation of single-threaded async execution." }
    ];
  } else if (query.includes("sql") || query.includes("postgres") || query.includes("database")) {
    docs = [
      { title: "SQLBolt Interactive Lessons", description: "Practical browser-based SQL environment with instant exercises.", url: "https://sqlbolt.com/", whyRecommended: "The absolute best interactive resource. Teaches querying syntaxes by making you write code directly in the browser with instant checks." },
      { title: "SQL Joins Visual Cheat Sheet", description: "Clear Venn diagrams mapping differences between Joins.", url: "https://images.squarespace-cdn.com/content/v1/552d5b6ee4b036577884d008/1557999863854-C16X4G5J0S90O0L70S8F/SQL+JOINS.png", whyRecommended: "A highly-reviewed visual reference sheet mapping Joins using clean mathematical Venn diagrams. Excellent for quick reference." }
    ];
    videos = [
      { title: "SQL Tutorial - Full Database Course", channel: "freeCodeCamp.org", url: "https://www.youtube.com/results?search_query=freeCodeCamp+SQL+Course", whyRecommended: "A robust, comprehensive 4-hour course covering schemas, normalization, aggregations, and subqueries with clear coding samples." },
      { title: "Database Design Course", channel: "Caleb Curry", url: "https://www.youtube.com/results?search_query=Caleb+Curry+Database+Design", whyRecommended: "Caleb makes database normalization, structural relationships, and relational constraints incredibly fun, clear, and highly engaging." }
    ];
  } else if (query.includes("pytorch")) {
    docs = [
      { title: "PyTorch Official Tutorials", description: "Step-by-step guides on tensors, custom layers, and model savings.", url: "https://pytorch.org/tutorials/", whyRecommended: "Directly updated by Meta AI and core developers. Features clear Python notebooks demonstrating state-of-the-art model training pipelines." },
      { title: "Deep Learning with PyTorch Cheat Sheet", description: "Summarized references for optimizers, activations, and dataloaders.", url: "https://pytorch.org/tutorials/beginner/ptcheat.html", whyRecommended: "An official quick-reference card mapping common neural network architectures, layer transformations, and tensor operations." }
    ];
    videos = [
      { title: "PyTorch for Beginners - Full Course", channel: "freeCodeCamp / Daniel Bourke", url: "https://www.youtube.com/results?search_query=Daniel+Bourke+PyTorch+Full+Course", whyRecommended: "Daniel Bourke offers a highly reviewed, highly energetic PyTorch deep-learning masterclass, featuring extensive coding and visualizations." },
      { title: "What is PyTorch?", channel: "AssemblyAI", url: "https://www.youtube.com/results?search_query=AssemblyAI+What+is+PyTorch", whyRecommended: "An excellent modern overview breaking down dynamic computation graphs, autograd flows, and backpropagation in an extremely clear visual style." }
    ];
  } else if (query.includes("aws") || query.includes("cloud")) {
    docs = [
      { title: "AWS Core Documentation", description: "Official technical resources for IAM, VPC, EC2, and serverless S3.", url: "https://docs.aws.amazon.com/", whyRecommended: "The definitive library for cloud configuration guidelines, ensuring 100% accurate system security and network architecture." },
      { title: "AWS Solutions Architect Cheat Sheets", description: "Extensive study cards for cloud systems and architectures.", url: "https://tutorialsdojo.com/aws-cheat-sheets/", whyRecommended: "Highly popular preparation guides featuring visual tables and comparison matrices of all major services. The gold standard for exam prep." }
    ];
    videos = [
      { title: "AWS Certified Cloud Practitioner Course", channel: "freeCodeCamp.org", url: "https://www.youtube.com/results?search_query=freeCodeCamp+AWS+Certified+Cloud+Practitioner", whyRecommended: "A massively popular 13-hour masterclass explaining global infrastructure, core services, and billing models with deep clarity." },
      { title: "AWS Services in 5 Minutes", channel: "Fireship", url: "https://www.youtube.com/results?search_query=Fireship+AWS+Services", whyRecommended: "An incredibly fast-paced, highly reviewed conceptual guide mapping AWS services using clean animations. Perfect for high-level understanding." }
    ];
  } else {
    // Dynamic fallback searches
    docs = [
      { title: `${concept} Documentation Guide`, description: `Learn how to configure, write, and execute standard ${concept} pipelines.`, url: `https://devdocs.io/#q=${encodeURIComponent(concept)}`, whyRecommended: "DevDocs consolidates official manuals from all major frameworks into a clean, searchable index. Always up-to-date." },
      { title: `${concept} Reference Cheat Sheet`, description: `Quick-reference code card listing syntax, options, and commands for ${concept}.`, url: `https://cheatography.com/search/?q=${encodeURIComponent(concept)}`, whyRecommended: "Cheatography provides highly rated, community-vetted reference sheets that condense syntax libraries for fast review." }
    ];
    videos = [
      { title: `${concept} Crash Course for Developers`, channel: "Traversy Media", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(concept + ' Traversy Media')}`, whyRecommended: "Brad Traversy's practical, code-focused crash courses are universally loved by developers for their clean coding setup and pacing." },
      { title: `What is ${concept} in 100 Seconds`, channel: "Fireship", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(concept + ' Fireship')}`, whyRecommended: "Fireship combines high-end visual animations with concise HTML/JS code, delivering the best high-level conceptual overview." }
    ];
  }

  return { docs, videos };
}
