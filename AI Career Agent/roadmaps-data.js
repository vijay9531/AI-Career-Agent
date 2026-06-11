/**
 * PathCraft AI - High-Fidelity Roadmap Presets & Tailoring Engine
 * Contains pre-compiled roadmaps for 6 major tech paths, adjusted dynamically
 * based on student background, current year, and learning pace.
 */

const ROADMAP_PRESETS = {
  webdev: {
    title: "Full-Stack Web Development",
    description: "Learn to build modern, responsive, and secure web applications from scratch, covering frontend interfaces, backend APIs, databases, and deployment.",
    salaryTrend: "$75,000 - $140,000/yr",
    marketDemand: "Critical / High",
    difficulty: "Beginner Friendly",
    skills: [
      { name: "HTML5 & CSS3", category: "Frontend" },
      { name: "JavaScript (ES6+)", category: "Frontend" },
      { name: "Responsive Layouts (Flexbox/Grid)", category: "Frontend" },
      { name: "React.js Framework", category: "Frontend" },
      { name: "Tailwind CSS / UI Kits", category: "Frontend" },
      { name: "Node.js & Express", category: "Backend" },
      { name: "RESTful API Design", category: "Backend" },
      { name: "Relational Databases (PostgreSQL)", category: "Database" },
      { name: "NoSQL Databases (MongoDB)", category: "Database" },
      { name: "Git & GitHub Version Control", category: "DevOps" },
      { name: "JWT Auth & Web Security", category: "Security" },
      { name: "Vercel / Netlify / Render hosting", category: "DevOps" }
    ],
    weeks: [
      {
        weekNum: 1,
        title: "Semantic Frontend Foundations",
        description: "Master clean HTML structure, advanced layout models, responsive designs, and Vanilla JavaScript essentials.",
        days: [
          { day: 1, title: "HTML5 Semantics & SEO", task: "Build a semantic document structure. Focus on sectioning elements (header, nav, main, article, footer) and basic SEO meta tags.", resources: "MDN Web Docs: HTML Semantics" },
          { day: 2, title: "Modern CSS layout with Flexbox", task: "Create a navigation bar, a product card layout, and an aligned profile layout using display: flex.", resources: "CSS-Tricks: Guide to Flexbox" },
          { day: 3, title: "CSS Grid & Responsiveness", task: "Build a multi-column responsive dashboard grid with media queries and grid-template-areas.", resources: "CSS-Tricks: Guide to Grid" },
          { day: 4, title: "JavaScript Variables & Control Flows", task: "Write functions to manipulate strings, filter arrays of objects, and handle conditional switch statements.", resources: "javascript.info: First Steps" },
          { day: 5, title: "DOM Manipulation & Event Handling", task: "Create an interactive modal popup and dynamic list addition entirely using document.querySelector and event listeners.", resources: "MDN: Introduction to the DOM" },
          { day: 6, title: "ES6+ Array Methods & Fetch API", task: "Perform a fetch call to a public JSON API and render the results in beautiful responsive cards using map() and filter().", resources: "javascript.info: Network Requests" },
          { day: 7, title: "Weekly Project Review & Git Init", task: "Initialize a local git repo, push your portfolio home page to GitHub, and test mobile responsiveness using Chrome DevTools.", resources: "GitHub Learning Lab" }
        ]
      },
      {
        weekNum: 2,
        title: "Modern React.js & Styling Systems",
        description: "Transition from imperative DOM manipulation to declarative UI component-based design with state, hooks, and effects.",
        days: [
          { day: 8, title: "React Components & JSX", task: "Set up a Vite-React app and create functional components using props to pass details to modular elements.", resources: "React Docs: Quick Start" },
          { day: 9, title: "State Management with useState", task: "Build an interactive multi-step questionnaire that stores and navigates intermediate user selections.", resources: "React Docs: State a Component's Memory" },
          { day: 10, title: "Effects & Lifecycle with useEffect", task: "Implement a dashboard that queries a weather API on load, including a loading spinner and graceful error banner.", resources: "React Docs: Synchronizing with Effects" },
          { day: 11, title: "React Context API", task: "Implement a dark/light mode context provider that lets any deep-nested sub-component toggle the app theme.", resources: "React Docs: Passing Data Deeply with Context" },
          { day: 12, title: "Tailwind CSS Integration", task: "Refactor your components using Tailwind classes. Focus on hover effects, active states, and transition utilities.", resources: "Tailwind CSS Documentation" },
          { day: 13, title: "Form Validation & React Hook Form", task: "Create a structured user sign-up form with regex-based validation (email format, password strength) and custom error alerts.", resources: "React Hook Form Guide" },
          { day: 14, title: "Component Deployment on Vercel", task: "Connect your GitHub repository to Vercel and complete your first continuous integration production build.", resources: "Vercel Docs: Deploying React" }
        ]
      },
      {
        weekNum: 3,
        title: "Backend Development & API Architecture",
        description: "Learn to build resilient server applications, handle database interactions, and secure routes with JWTs.",
        days: [
          { day: 15, title: "Node.js Runtime & NPM modules", task: "Configure a Node server, import native modules like fs and path, and inspect the package.json dependency tree.", resources: "Node.js Dev Guide" },
          { day: 16, title: "Express Server & Route Handlers", task: "Create Express routes handling GET, POST, PUT, and DELETE operations, returning structured JSON response objects.", resources: "Express Guide: Routing" },
          { day: 17, title: "Middleware Architecture", task: "Write custom request logging middleware, body parsing schema, and a global try-catch error handler middleware.", resources: "Express Guide: Writing Middleware" },
          { day: 18, title: "SQL Database Integration (PostgreSQL)", task: "Connect Express to a PostgreSQL database (or Supabase instance) and run raw SQL queries using pg-client.", resources: "Supabase Quick Start" },
          { day: 19, title: "Relational Schemas & Migrations", task: "Design a relational schema with foreign key constraints linking users to specific roadmap cards.", resources: "Prisma or Knex Migration Guides" },
          { day: 20, title: "NoSQL Alternative (MongoDB & Mongoose)", task: "Define structured schemas using Mongoose models and build queries with conditions, sorting, and limit parameters.", resources: "Mongoose ODM Documentation" },
          { day: 21, title: "Comprehensive REST API Testing", task: "Write API collection calls in Postman or ThunderClient, checking status codes, headers, and response formats.", resources: "Postman Learning Center" }
        ]
      },
      {
        weekNum: 4,
        title: "Authentication, Security & Production Deployment",
        description: "Wrap up the stack by adding login mechanisms, CORS configurations, session tokens, and hosting the entire system.",
        days: [
          { day: 22, title: "Authentication Flow & Bcrypt", task: "Implement database user registration, hashing raw user passwords using bcrypt before saving to the DB.", resources: "Bcrypt Node.js Guidelines" },
          { day: 23, title: "JSON Web Tokens (JWT)", task: "Issue signed JWT tokens upon login and create an authorization header parsing middleware to secure private routes.", resources: "JWT.io: Introduction" },
          { day: 24, title: "CORS Policies & Web Security Headers", task: "Configure CORS limits to restrict incoming API calls strictly to approved client domains. Set basic security headers.", resources: "Express CORS middleware docs" },
          { day: 25, title: "Environment Configuration", task: "Migrate all sensitive database strings, tokens, and ports to a secure .env file. Verify process.env load checks.", resources: "dotenv NPM documentation" },
          { day: 26, title: "Render/Railway Server Hosting", task: "Configure and deploy your Express API server to Render, setting up database environment variables in the console.", resources: "Render Backend Deployment Guide" },
          { day: 27, title: "Full-Stack Integration Check", task: "Connect your hosted React frontend with your hosted Express API. Handle loading skeletons and network errors elegantly.", resources: "Full Stack Integration Checklist" },
          { day: 28, title: "API Documentation (Swagger/OpenAPI)", task: "Create structured API documentation outlining endpoints, expected JSON payloads, and response shapes.", resources: "Swagger Editor Guide" },
          { day: 29, title: "Performance Tuning & Compression", task: "Implement Express compression and asset caching headers to optimize client render loading times.", resources: "PageSpeed Insights Optimization" },
          { day: 30, title: "Final Launch & Presentation Preparation", task: "Write a detailed README with architectural charts, host URLs, setup instructions, and record a video demo.", resources: "Awesome README Templates" }
        ]
      }
    ],
    projects: [
      {
        difficulty: "Beginner",
        title: "QuickTask: Responsive Kanban Board",
        techStack: ["HTML5", "Vanilla CSS", "JavaScript ES6", "LocalStorage"],
        summary: "A clean Trello-like task manager where cards can be created, edited, moved across stages, and persist across page reloads.",
        steps: [
          "Create a grid layout with three columns (To-Do, In Progress, Done).",
          "Implement click event listeners to open a dialog to create cards with title, priority badge, and deadline.",
          "Add click buttons to shift cards between columns, updating status key in a local JavaScript array.",
          "Write state-sync functions to save the array to LocalStorage on every single mutation.",
          "Enhance visually with custom drag-and-drop actions or animations when cards transition columns."
        ]
      },
      {
        difficulty: "Intermediate",
        title: "RecipeSphere: Dynamic Search Engine",
        techStack: ["React.js", "Tailwind CSS", "Vite", "MealDB API", "Lucide Icons"],
        summary: "A recipe discovery dashboard with category filters, dynamic recipe search, detail views with video guides, and user favorites collection.",
        steps: [
          "Use Vite to configure a React application and install Tailwind CSS for styling.",
          "Create reusable cards, a hero search component, a floating modal, and category pill chips.",
          "Query the MealDB public API based on input terms and category filters, adding loading state skeletons.",
          "Design a favorites panel powered by Context API that lets users bookmark recipes across sub-components.",
          "Deploy the web app live on Vercel and write basic user test scripts."
        ]
      },
      {
        difficulty: "Advanced",
        title: "DevCollab: Realtime Dev Portfolio Portal",
        techStack: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
        summary: "A platform where developers can create profiles, upload projects with descriptions, search projects by tag, and review others' portfolios.",
        steps: [
          "Establish an Express server connected to MongoDB, defining schemas for Users and Projects.",
          "Build absolute authentication flows using bcrypt password hashing and JWT token cookies.",
          "Construct secure API endpoints enabling authenticated users to upload, update, or remove projects.",
          "Create a gorgeous React dashboard showcasing projects in a glassmorphic grid with search, tags, and comments.",
          "Configure CORS policies, secure variables in .env, and deploy frontend to Vercel and backend to Render."
        ]
      }
    ],
    interviewPrep: {
      weeklyFocus: [
        "Week 1: Core JS scopes, closures, event loops, DOM performance, and responsive layout differences.",
        "Week 2: React component life cycles, hook rules, state re-renders, and memoization features.",
        "Week 3: REST design guidelines, HTTP status codes, SQL query indexing, and CORS restrictions.",
        "Week 4: Web security basics (XSS/CSRF mitigation), JWT token storage safety, and system integration testing."
      ],
      qna: [
        {
          question: "Explain the differences between let, const, and var.",
          answer: "var is function-scoped, hoisted (accessible as undefined before initialization), and can be re-declared. let and const are block-scoped, hoisted but kept in a 'Temporal Dead Zone' (making reference errors if accessed early), and cannot be re-declared. const additionally prevents variable re-assignment, though it does not make objects or arrays deeply immutable."
        },
        {
          question: "What is the JavaScript Event Loop?",
          answer: "The event loop is the engine model that enables single-threaded JS to handle asynchronous tasks. It processes functions in the Call Stack. When an async API completes (like fetch or timer), its callback enters the Callback Queue (for macros tasks) or Microtask Queue (for Promises/mutation observers). The Event Loop constantly checks if the Call Stack is empty; if it is, it pushes microtasks first, then macrotasks into the Stack to execute."
        },
        {
          question: "Explain Virtual DOM and how React renders components.",
          answer: "The Virtual DOM is a lightweight JS object copy of the real DOM. When a component's state or props change, React creates a new Virtual DOM tree and compares it with the previous tree using a 'diffing' algorithm (Reconciliation). React identifies the minimal set of differences and batches those actual updates to change the real browser DOM, saving performance costs."
        },
        {
          question: "Explain HTTP status code groups.",
          answer: "HTTP status codes describe server responses: 1xx are Informational (processing requests); 2xx indicate Success (200 OK, 201 Created); 3xx are Redirects (301 Permanent, 302 Found); 4xx are Client Errors (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found); 5xx represent Server Errors (500 Internal Error, 502 Bad Gateway, 503 Service Unavailable)."
        },
        {
          question: "What is CORS, and how do you resolve its issues?",
          answer: "Cross-Origin Resource Sharing (CORS) is a browser security mechanism that blocks web clients from fetching resources from a different domain, port, or protocol unless the receiving server explicitly sends headers permitting it. To resolve, you configure the server to return the 'Access-Control-Allow-Origin' header specifying the client's domain, or use the Express CORS middleware."
        }
      ],
      flashcards: [
        { term: "Closures", definition: "A function bundled together with references to its surrounding state (the lexical environment)." },
        { term: "Debouncing", definition: "Coalescing multiple sequential web events into a single execution after a set quiet period." },
        { term: "Prop Drilling", definition: "Passing React props through deep arrays of nested components that do not need them directly." },
        { term: "Index", definition: "A database structure that allows search operations to locate rows quickly without sweeping the table." },
        { term: "JWT", definition: "JSON Web Token - A secure compact string representing claims signed using secret keys." }
      ]
    }
  },
  datascience: {
    title: "Data Science & Analytics",
    description: "Derive key business insights from massive data structures using statistics, data preparation scripts, data modeling, algorithms, and visualization tools.",
    salaryTrend: "$80,000 - $145,000/yr",
    marketDemand: "Extremely High",
    difficulty: "Intermediate",
    skills: [
      { name: "Python Programming", category: "Core" },
      { name: "Jupyter Notebooks", category: "Tool" },
      { name: "Pandas (Data Wrangling)", category: "Analysis" },
      { name: "NumPy (Numerical Operations)", category: "Analysis" },
      { name: "Matplotlib & Seaborn", category: "Visualization" },
      { name: "SQL (Complex Joins & CTEs)", category: "Database" },
      { name: "Statistics & Probability", category: "Math" },
      { name: "Scikit-Learn (Basic ML)", category: "Machine Learning" },
      { name: "Data Cleaning & Preprocessing", category: "Analysis" },
      { name: "PowerBI or Tableau", category: "BI Tool" },
      { name: "Linear Regression & Classification", category: "Machine Learning" },
      { name: "Git Version Control", category: "DevOps" }
    ],
    weeks: [
      {
        weekNum: 1,
        title: "Python Data structures & SQL Foundation",
        description: "Master foundational scripting for analytics, array handling, and complex relational database queries.",
        days: [
          { day: 1, title: "Python Advanced Scripts", task: "Write functions utilizing list comprehensions, dictionary mappings, and lambda functions for array manipulation.", resources: "Kaggle: Python Course" },
          { day: 2, title: "SQL Basics & Filtering", task: "Execute basic SELECT, WHERE, and ORDER BY queries on real datasets to filter records.", resources: "SQLBolt Interactive SQL lessons" },
          { day: 3, title: "Relational Joins & Subqueries", task: "Create queries utilizing INNER, LEFT, and RIGHT joins combined with nested subqueries to consolidate separate table keys.", resources: "SQLBolt: Complex Joins" },
          { day: 4, title: "SQL Window Functions & CTEs", task: "Implement Common Table Expressions (CTEs) and window functions like DENSE_RANK() and SUM() OVER PARTITION BY.", resources: "LearnSQL window function guides" },
          { day: 5, title: "NumPy Arrays & Linear Algebra", task: "Create multidimensional arrays, calculate matrix dot products, and manipulate vector shapes.", resources: "NumPy Quickstart Tutorial" },
          { day: 6, title: "Jupyter Setup & CSV Importing", task: "Install Jupyter, configure conda environments, load messy CSV datasets, and inspect sizes and column headers.", resources: "Jupyter Notebook Documentation" },
          { day: 7, title: "Weekly SQL Challenge", task: "Solve 5 SQL query challenges on platform sites like LeetCode or Hackerrank, documenting queries in a local repo.", resources: "LeetCode Database Challenges" }
        ]
      },
      {
        weekNum: 2,
        title: "Pandas Wrangling & Exploratory Analysis",
        description: "Deep dive into Pandas, parsing datasets, handling empty values, aggregating groups, and visualizing charts.",
        days: [
          { day: 8, title: "Pandas Series & DataFrames", task: "Create DataFrames from scratch and access elements using advanced indexing (.loc, .iloc).", resources: "Pandas User Guide" },
          { day: 9, title: "Handling Missing Data", task: "Analyze missing fields using .isnull().sum() and handle them with strategic dropna() or fillna() mean/mode interpolation.", resources: "Pandas: Handling Missing Data" },
          { day: 10, title: "Data Filtering & Sorting", task: "Use boolean indexing to filter rows matching complex conditional expressions (e.g. Sales > 5000 and Region = 'West').", resources: "Pandas: Filtering guide" },
          { day: 11, title: "Groupby & Aggregations", task: "Run groupby operations aggregating custom columns (e.g., average profit, total sales count, max sales values).", resources: "Pandas: Groupby tutorial" },
          { day: 12, title: "Merging & Concatenating", task: "Combine separate datasets using .merge() with keys and .concat() on custom axes.", resources: "Pandas: Merge and Join Guide" },
          { day: 13, title: "Matplotlib Plots", task: "Plot basic line graphs, scatter plots, and bar charts, customizing colors, title labels, and legends.", resources: "Matplotlib Pyplot Guide" },
          { day: 14, title: "Seaborn Charts & Correlations", task: "Use Seaborn to render statistical distribution plots, box plots, and heatmaps showcasing correlation coefficients.", resources: "Seaborn Tutorial" }
        ]
      },
      {
        weekNum: 3,
        title: "Statistics, Probability & Feature Prep",
        description: "Implement core statistical operations and scale columns for modeling.",
        days: [
          { day: 15, title: "Descriptive Statistics", task: "Calculate dataset mean, median, mode, variance, and standard deviations, plotting distribution skewness.", resources: "Statistics Course basics" },
          { day: 16, title: "Hypothesis Testing & P-Values", task: "Run two-sample t-tests, calculating p-values and determining statistical significance on sample differences.", resources: "Hypothesis Testing Guide" },
          { day: 17, title: "Probability Distributions", task: "Visualize normal, binomial, and Poisson distributions, and check Central Limit Theorem behaviors.", resources: "Probability Theory principles" },
          { day: 18, title: "Outlier Detection", task: "Detect dataset outliers using Z-scores and IQR ranges, visualizing them clearly in box plots.", resources: "Outlier Detection methods" },
          { day: 19, title: "One-Hot Encoding", task: "Convert categorical textual columns into numerical representations using pd.get_dummies() and Scikit-Learn OneHotEncoder.", resources: "Scikit-Learn Preprocessing" },
          { day: 20, title: "Feature Scaling & Standardization", task: "Standardize column vectors using MinMaxScaler and StandardScaler from sklearn.preprocessing.", resources: "Scale, Standardize, Normalize guide" },
          { day: 21, title: "Data Profiling Report", task: "Generate comprehensive auto-reports using ydata-profiling, exporting findings to a clean HTML index.", resources: "YData Profiling Docs" }
        ]
      },
      {
        weekNum: 4,
        title: "Introduction to Machine Learning & Storytelling",
        description: "Configure models, perform predictions, evaluate performance metrics, and prepare dashboards.",
        days: [
          { day: 22, title: "Train-Test Splits", task: "Divide dataset features and labels into training and evaluation blocks using train_test_split.", resources: "sklearn.model_selection guide" },
          { day: 23, title: "Linear Regression Modeling", task: "Train a Linear Regression model, evaluate coefficients, and predict targets on test sets.", resources: "Scikit-Learn: Linear Regression" },
          { day: 24, title: "Model Evaluation (Regression)", task: "Calculate Mean Absolute Error (MAE), Mean Squared Error (MSE), R-squared, and Root Mean Squared Error (RMSE).", resources: "Regression Metrics Guide" },
          { day: 25, title: "Logistic Regression Classification", task: "Train a binary classifier using Logistic Regression to predict binary outcomes.", resources: "Scikit-Learn: Logistic Classification" },
          { day: 26, title: "Classification Metrics", task: "Produce a confusion matrix, print a classification report with precision, recall, and F1-score details.", resources: "Classification Metrics Guide" },
          { day: 27, title: "K-Means Clustering Basics", task: "Implement basic unsupervised learning clusters on datasets and use elbow method plots to select K values.", resources: "Scikit-Learn: Clustering" },
          { day: 28, title: "PowerBI/Tableau Setup", task: "Import clean datasets into PowerBI or Tableau and map dashboard layouts with interactive slider filters.", resources: "Microsoft PowerBI Training Guides" },
          { day: 29, title: "Building a Streamlit App", task: "Create an interactive Python web application with Streamlit showcasing your ML predictions on the fly.", resources: "Streamlit Get Started Docs" },
          { day: 30, title: "Final Portfolio Presentation", task: "Publish your datasets and Jupyter notebooks to GitHub, including a PDF report summarizing key findings.", resources: "Awesome Data Science Portfolios" }
        ]
      }
    ],
    projects: [
      {
        difficulty: "Beginner",
        title: "RetailPulse: Sales Performance Analyzer",
        techStack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
        summary: "Load and sanitize a messy retail sales dataset, aggregate average monthly profits, evaluate geographical sales trends, and chart outcomes.",
        steps: [
          "Import CSV sales records in a Jupyter notebook.",
          "Clean missing price fields, format date strings, and detect transaction anomalies.",
          "Group transaction logs by category and month to find profit values.",
          "Produce Seaborn bar charts showing category sales trends and heatmaps showing monthly patterns.",
          "Draft a report outlining 3 specific actions management should take based on sales fluctuations."
        ]
      },
      {
        difficulty: "Intermediate",
        title: "AirbnbInsight: Pricing Analysis Dashboard",
        techStack: ["SQL", "Python", "Tableau/PowerBI", "Pandas", "Linear Regression"],
        summary: "Use SQL queries to aggregate rental details, clean features in Python, train pricing regressions, and construct interactive maps.",
        steps: [
          "Import raw housing tables into a relational database and write CTE joins.",
          "Clean host metrics, perform One-Hot Encoding on room types, and normalize pricing.",
          "Configure a Linear Regression model predicting listing prices based on size, ratings, and locations.",
          "Examine coefficients to identify key price factors (e.g., location score impact).",
          "Connect data to PowerBI or Tableau to render property maps, pricing selectors, and reviews."
        ]
      },
      {
        difficulty: "Advanced",
        title: "ChurnGuard: Predictive Customer Analytics Platform",
        techStack: ["Python", "Scikit-Learn", "Streamlit", "Pandas", "XGBoost", "Docker"],
        summary: "Build an end-to-end churn prediction application that identifies at-risk subscribers, outputs metrics, and features a prediction dashboard.",
        steps: [
          "Wrangle structured telecom subscription records, balancing skew values.",
          "Create scaled pipelines using Scikit-Learn transformers and encode categoricals.",
          "Train Logistic Regression and Random Forest models, tuning parameters with GridSearch.",
          "Produce detailed Confusion Matrices, ROC-AUC curve charts, and feature importance rankings.",
          "Implement a Streamlit dashboard showing classification outputs and deploy it in a Docker container."
        ]
      }
    ],
    interviewPrep: {
      weeklyFocus: [
        "Week 1: SQL queries (Joins, CTEs, Window functions), Python data types, list comprehensions, and array configurations.",
        "Week 2: Pandas operations (.loc/.iloc, Groupby, Join mechanisms, index alignments) and Seaborn graphs.",
        "Week 3: Standard statistical metrics, Probability Distributions, Hypothesis testing rules, and Outlier detections.",
        "Week 4: Regression and Classification metrics, scaling methods, and basic model comparison guidelines."
      ],
      qna: [
        {
          question: "Explain the difference between INNER JOIN, LEFT JOIN, and RIGHT JOIN.",
          answer: "INNER JOIN returns rows only when there is a match in both joined tables. LEFT JOIN returns all rows from the left table and matching rows from the right table (unmatched right rows become NULL). RIGHT JOIN does the reverse, preserving all right rows and mapping unmatched left records to NULL."
        },
        {
          question: "What is the difference between Series and DataFrame in Pandas?",
          answer: "A Series is a one-dimensional labeled array capable of holding any data type (similar to a list with custom indexes). A DataFrame is a two-dimensional, size-mutable, tabular data structure with labeled axes (rows and columns), resembling an Excel sheet or SQL table, where each column is essentially a Series."
        },
        {
          question: "What is a p-value in statistics?",
          answer: "A p-value is the probability of obtaining test results at least as extreme as the observed results, assuming that the null hypothesis is true. A lower p-value (typically <= 0.05) indicates strong evidence against the null hypothesis, leading to its rejection in favor of the alternative hypothesis."
        },
        {
          question: "Explain the Bias-Variance Tradeoff.",
          answer: "Bias represents errors from simplistic assumptions in the model, causing underfitting. Variance represents errors from overly complex assumptions, where the model fits training noise and generalizes poorly, causing overfitting. The tradeoff is the challenge of minimizing both errors simultaneously to achieve optimal model performance on unseen data."
        },
        {
          question: "What are Precision, Recall, and F1-score?",
          answer: "Precision is the ratio of true positives to total predicted positives (T.P / (T.P + F.P)), indicating accuracy of positive predictions. Recall is the ratio of true positives to actual positives (T.P / (T.P + F.N)), measuring positive identification coverage. F1-score is the harmonic mean of Precision and Recall, providing a balanced single metric, particularly useful for imbalanced datasets."
        }
      ],
      flashcards: [
        { term: "Imputation", definition: "Replacing missing data entries with estimated statistical values (mean, median, mode)." },
        { term: "Overfitting", definition: "A model fitting training data too closely, capturing noise and generalizing poorly to new data." },
        { term: "Multicollinearity", definition: "A phenomenon where two or more predictor variables in a multiple regression model are highly correlated." },
        { term: "A/B Testing", definition: "A randomized experiment comparing two versions (A and B) to determine which performs better." },
        { term: "Confusion Matrix", definition: "A tabular layout that visualizes the performance of a supervised classification algorithm." }
      ]
    }
  },
  ai: {
    title: "Artificial Intelligence & Machine Learning",
    description: "Build intelligent systems using deep learning, neural networks, machine learning algorithms, computer vision, and modern large language models.",
    salaryTrend: "$95,000 - $170,000/yr",
    marketDemand: "Critical / Maximum",
    difficulty: "Advanced",
    skills: [
      { name: "Python Scripts", category: "Core" },
      { name: "Linear Algebra & Calculus", category: "Math" },
      { name: "Scikit-Learn Framework", category: "ML" },
      { name: "Supervised & Unsupervised ML", category: "ML" },
      { name: "Deep Learning Fundamentals", category: "DL" },
      { name: "PyTorch (Neural Networks)", category: "Deep Learning" },
      { name: "TensorFlow Framework", category: "Deep Learning" },
      { name: "Computer Vision (OpenCV)", category: "AI Subdomain" },
      { name: "Natural Language Processing (NLP)", category: "AI Subdomain" },
      { name: "Hugging Face (Transformers)", category: "GenAI" },
      { name: "Gemini API / LLM Prompting", category: "GenAI" },
      { name: "Model Tuning & Hyperparameters", category: "DL" }
    ],
    weeks: [
      {
        weekNum: 1,
        title: "Mathematical Foundations & Classical ML",
        description: "Master linear algebra, calculus, statistical probabilities, and classical Scikit-Learn models.",
        days: [
          { day: 1, title: "Linear Algebra & Vectors", task: "Write Python scripts calculating vector projections, eigenvalues, and singular value decompositions (SVD).", resources: "3Blue1Brown: Essence of Linear Algebra" },
          { day: 2, title: "Calculus & Gradient Descent", task: "Implement raw gradient descent from scratch in Python to find the local minimum of a cost function.", resources: "Calculus & Optimization guides" },
          { day: 3, title: "Linear & Logistic Regressions", task: "Implement multivariate linear and binary logistic regression models, inspecting coefficients.", resources: "Scikit-Learn documentation" },
          { day: 4, title: "Decision Trees & Random Forests", task: "Train decision trees and random forests, plotting tree nodes and feature importance vectors.", resources: "StatQuest: Random Forests" },
          { day: 5, title: "Support Vector Machines (SVM)", task: "Implement classifiers using radial basis functions and check hyperparameter impacts (C, gamma).", resources: "Scikit-Learn SVM Guides" },
          { day: 6, title: "Unsupervised Clustering & PCA", task: "Run K-Means clustering and apply Principal Component Analysis (PCA) to project high-dimensional data down to 2D.", resources: "PCA Visual Explanation" },
          { day: 7, title: "Model Validation & K-Fold", task: "Validate models using cross-validation and hyperparameter grids (GridSearchCV) to avoid overfitting.", resources: "Scikit-Learn Model Evaluation" }
        ]
      },
      {
        weekNum: 2,
        title: "Deep Learning Foundations & PyTorch",
        description: "Configure multi-layer perceptrons, forward/backward propagation, and PyTorch deep learning models.",
        days: [
          { day: 8, title: "Neural Networks from scratch", task: "Build a single neuron model calculating weights, biases, Sigmoid activation, and backpropagation in NumPy.", resources: "Neural Networks Guide" },
          { day: 9, title: "PyTorch Basics & Tensors", task: "Install PyTorch, create tensors, check GPU availability, and execute autograd backpropagation flows.", resources: "PyTorch tutorials: Tensors" },
          { day: 10, title: "Multi-Layer Perceptron in PyTorch", task: "Design a class inheriting nn.Module mapping Linear layers, ReLU activations, and CrossEntropyLoss.", resources: "PyTorch: Neural Network Module" },
          { day: 11, title: "Optimizer selections & training loops", task: "Write PyTorch training loops utilizing SGD and Adam optimizers to train on dummy datasets.", resources: "PyTorch: Optimizing parameters" },
          { day: 12, title: "Convolutional Neural Networks (CNN)", task: "Create layers with Conv2D, MaxPool2D, and Flatten structures to handle image data arrays.", resources: "Stanford CS231n: CNNs" },
          { day: 13, title: "Image Classification with PyTorch", task: "Train a CNN model on the MNIST or CIFAR-10 image database, measuring validation accuracies.", resources: "PyTorch: Image classification tutorial" },
          { day: 14, title: "Transfer Learning & torchvision", task: "Import ResNet models with pre-trained weights from torchvision, modifying the final classification head.", resources: "PyTorch: Transfer Learning Tutorial" }
        ]
      },
      {
        weekNum: 3,
        title: "NLP, Sequence Models & Hugging Face",
        description: "Explore sequence models, tokenization pipelines, embeddings, and pre-trained Hugging Face transformers.",
        days: [
          { day: 15, title: "Text Preprocessing & Tokenization", task: "Build text pipelines using NLTK or SpaCy to strip stopwords, tokenize phrases, and apply lemmatization.", resources: "SpaCy Get Started Guide" },
          { day: 16, title: "TF-IDF & Word Embeddings", task: "Convert text corpora into numerical values using TF-IDF vectors and train small Word2Vec embeddings.", resources: "Word2Vec Overview" },
          { day: 17, title: "Recurrent Neural Networks (RNN & LSTM)", task: "Understand sequence models, hidden states, and train a basic LSTM for sentiment analysis.", resources: "Colah's blog: Understanding LSTMs" },
          { day: 18, title: "Attention Mechanism & Transformers", task: "Examine the Self-Attention mechanism and the standard Encoder-Decoder architecture.", resources: "The Illustrated Transformer" },
          { day: 19, title: "Hugging Face Pipelines", task: "Install transformers, download pre-trained sentiment analysis or text generation models via pipelines.", resources: "Hugging Face Course Chapter 1" },
          { day: 20, title: "Fine-tuning Transformers", task: "Fine-tune a BERT-like classifier on a custom text classification dataset using Hugging Face Trainer.", resources: "Hugging Face: Fine-Tuning Tutorial" },
          { day: 21, title: "Evaluating Language Models", task: "Understand evaluation metrics including Perplexity, BLEU, and ROUGE scoring for generative texts.", resources: "NLP Evaluation Metrics Guide" }
        ]
      },
      {
        weekNum: 4,
        title: "Generative AI, Large Language Models & RAG",
        description: "Integrate LLM API endpoints, compile prompt strategies, and construct Retrieval-Augmented Generation architectures.",
        days: [
          { day: 22, title: "LLM API Integration (Gemini)", task: "Sign up for Google AI Studio, get an API key, and write a Python script requesting responses from Gemini Flash.", resources: "Google Gen AI Quickstart" },
          { day: 23, title: "Advanced Prompt Engineering", task: "Implement Few-Shot prompting, Chain-of-Thought flows, and system context rules to guide structured outputs.", resources: "Prompt Engineering Guide" },
          { day: 24, title: "Structured JSON AI Outputs", task: "Configure Gemini API calls with ResponseSchema to enforce output structures strictly in JSON formats.", resources: "Gemini API: Structured Outputs" },
          { day: 25, title: "Vector Databases (Chroma/Pinecone)", task: "Install ChromaDB or FAISS locally, generate embeddings for textual chunks, and perform vector searches.", resources: "Vector Databases introductory course" },
          { day: 26, title: "RAG System implementation", task: "Assemble RAG systems linking search queries to text chunks, feeding results as context to LLMs.", resources: "Retrieval-Augmented Generation guide" },
          { day: 27, title: "LangChain or LlamaIndex Basics", task: "Create modular text chains and question-answer index configurations using LangChain or LlamaIndex.", resources: "LangChain Quickstart Documentation" },
          { day: 28, title: "LLM Agent concepts", task: "Design structured agents utilizing ReAct workflows enabling the model to make API decisions.", resources: "LLM Agents introduction guides" },
          { day: 29, title: "Quantization & Model Deployment", task: "Deploy models using Ollama or vLLM, and check quantization formats (GGUF, AWQ).", resources: "Local LLM Deployment Guides" },
          { day: 30, title: "Final AI Project presentation", task: "Compile pipeline graphs, write an extensive README with performance details, and launch your demo on Hugging Face Spaces.", resources: "Awesome Hugging Face Space Templates" }
        ]
      }
    ],
    projects: [
      {
        difficulty: "Beginner",
        title: "SkinPulse: Dermatological Classifier",
        techStack: ["Python", "Scikit-Learn", "OpenCV", "Random Forest", "Streamlit"],
        summary: "Load and pre-process skin health images, extract histogram features using OpenCV, train classical classifiers, and construct validation interfaces.",
        steps: [
          "Import dermal datasets and crop/resize matrices utilizing OpenCV filters.",
          "Convert images to color histograms and flatten them into feature vectors.",
          "Train a Random Forest classifier, tuning estimators using cross-validation.",
          "Export classification reports showing precision, recall, and ROC matrices.",
          "Wrap the pipeline in a simple Streamlit interface to classify uploaded images."
        ]
      },
      {
        difficulty: "Intermediate",
        title: "MediScan: Chest X-Ray Diagnosis AI",
        techStack: ["PyTorch", "Torchvision", "ResNet-50", "Python", "Flask", "CUDA"],
        summary: "Leverage ResNet-50 transfer learning in PyTorch to classify chest X-Ray scan images with gradient cam visual overlays.",
        steps: [
          "Organize chest scan image repositories into training and test folders.",
          "Apply torchvision transforms (rotation, flipping, color adjustments) for augmentation.",
          "Load ResNet-50 with pretrained weights, swapping the final layer for a binary target classification header.",
          "Configure PyTorch training loops with Adam optimizers on CUDA GPUs.",
          "Save the best-performing weights, build a Flask API server, and return diagnosis tags."
        ]
      },
      {
        difficulty: "Advanced",
        title: "KnoVault: Semantic RAG Document Engine",
        techStack: ["Python", "Gemini API", "ChromaDB", "LangChain", "Streamlit", "SentenceTransformers"],
        summary: "Create a semantic research search engine where users can upload PDFs, generate text embeddings, query vector databases, and get hallucination-free answers.",
        steps: [
          "Create text chunking utilities utilizing LangChain text splitters.",
          "Generate document embeddings using sentence-transformers (or Google Embeddings API).",
          "Load text vectors into a local ChromaDB instance, testing top-K search queries.",
          "Formulate custom prompt blocks appending vector outputs as context for Gemini Flash.",
          "Build an interactive Streamlit UI rendering chat feeds and pdf source citations."
        ]
      }
    ],
    interviewPrep: {
      weeklyFocus: [
        "Week 1: Core math (Linear algebra dot products, Calculus derivatives, optimization loops) and classical ML models.",
        "Week 2: PyTorch configurations (Tensors, Autograd, Model classes) and CNN mechanisms.",
        "Week 3: Text pipelines, TF-IDF vs. Word2Vec, Attention matrices, and transformer architectures.",
        "Week 4: RAG design strategies, vector databases, prompt engineering guidelines, and LLM tuning."
      ],
      qna: [
        {
          question: "Explain the difference between L1 and L2 regularization.",
          answer: "L1 regularization (Lasso) adds the absolute values of coefficients as a penalty to the loss function, which can shrink weights to zero and perform automatic feature selection. L2 regularization (Ridge) adds the squared values of coefficients, which penalizes large weights but shrinks them asymptotically toward zero without zeroing them out completely, keeping all features."
        },
        {
          question: "What is Backpropagation in neural networks?",
          answer: "Backpropagation is the algorithm used to calculate the gradient of the loss function with respect to the weights of the network. It uses the chain rule of calculus, flowing backward from the output layer to the input layer. These calculated gradients are then used by optimization algorithms (like gradient descent) to update the weights and minimize the overall loss."
        },
        {
          question: "What is the Self-Attention mechanism in Transformers?",
          answer: "Self-Attention allows a model to associate each word in a sequence with other words in the same sequence to capture contextual relationships. For each token, the model computes Query (Q), Key (K), and Value (V) vectors. It calculates attention scores by taking the dot product of Q and K, scaling it, applying softmax to get weights, and multiplying them by V to produce a weighted representation."
        },
        {
          question: "Explain how Retrieval-Augmented Generation (RAG) works.",
          answer: "RAG improves LLM answers by querying external sources. When a user asks a question, the system generates a vector embedding of the query and searches a vector database (e.g. Chroma) to retrieve the most semantically relevant text chunks. It then appends these retrieved chunks as context into the prompt, enabling the LLM to generate accurate, source-cited responses without hallucinating."
        },
        {
          question: "What is the difference between fine-tuning and prompt engineering?",
          answer: "Prompt engineering guides an LLM's output by crafting context, system instructions, and examples within the input prompt without altering the model's weights. Fine-tuning actually updates the model's weights by training it on a custom, labeled dataset, tailoring it to specific domains, tones, or structured outputs."
        }
      ],
      flashcards: [
        { term: "Gradient Descent", definition: "An optimization algorithm used to minimize a loss function by iteratively moving in the direction of steepest descent." },
        { term: "Activation Function", definition: "A mathematical function added to neural networks to introduce non-linearity, enabling the model to learn complex patterns." },
        { term: "Embedding", definition: "A low-dimensional, continuous vector representation of high-dimensional data (like text or images) that captures semantic relationships." },
        { term: "Epoch", definition: "One complete pass of the entire training dataset forward and backward through the neural network." },
        { term: "Hallucination", definition: "A phenomenon where an AI model generates responses that are coherent but factually incorrect or unsupported by context." }
      ]
    }
  },
  cybersecurity: {
    title: "Cybersecurity & Ethical Hacking",
    description: "Protect networks, computer systems, and applications from cyber threats, perform vulnerability assessments, and learn ethical hacking techniques.",
    salaryTrend: "$85,000 - $150,000/yr",
    marketDemand: "High / Consistent",
    difficulty: "Intermediate",
    skills: [
      { name: "Linux Administration", category: "Core" },
      { name: "Networking (TCP/IP, DNS)", category: "Core" },
      { name: "Bash & Python Scripting", category: "Automation" },
      { name: "Ethical Hacking & Recon", category: "Security" },
      { name: "Vulnerability Scanning", category: "Security" },
      { name: "Nmap & Wireshark Tools", category: "Tools" },
      { name: "OWASP Top 10 Risks", category: "AppSec" },
      { name: "Metasploit Framework", category: "Tools" },
      { name: "Cryptography basics", category: "Core" },
      { name: "Incident Response", category: "Defense" },
      { name: "SIEM & Log Analysis", category: "Defense" },
      { name: "CompTIA Security+ concepts", category: "Certification" }
    ],
    weeks: [
      {
        weekNum: 1,
        title: "Linux Administration & Network Security",
        description: "Master Linux terminal commands, access permissions, network models, and packet inspection.",
        days: [
          { day: 1, title: "Linux File Systems & Bash", task: "Practice terminal navigation, file creation, piping outputs, grep filters, and chmod permission configurations.", resources: "OverTheWire: Bandit wargame" },
          { day: 2, title: "TCP/IP & OSI network layers", task: "Analyze the functions of the 7 OSI layers, focusing on TCP/IP structures, ports, and protocols.", resources: "Professor Messer: CompTIA Security+ Network" },
          { day: 3, title: "DNS, DHCP, & Routing protocols", task: "Map out domain resolution patterns and inspect router address structures.", resources: "Networking fundamentals course" },
          { day: 4, title: "Wireshark Packet Analysis", task: "Capture local web traffic using Wireshark, filtering for specific IP addresses and parsing TCP handshakes.", resources: "Wireshark University Tutorials" },
          { day: 5, title: "Network Port Scanning with Nmap", task: "Configure Nmap commands running service detections (-sV) and OS probes (-O) on sandbox systems.", resources: "Nmap Reference Guide" },
          { day: 6, title: "Firewall Rules & IPTables", task: "Configure local firewall settings (ufw or iptables) to block incoming connections on specific ports.", resources: "Linux Firewalls documentation" },
          { day: 7, title: "Weekly Networking Review", task: "Construct a local sandbox network map using Cisco Packet Tracer or static diagrams, identifying risks.", resources: "Cisco Packet Tracer Tutorials" }
        ]
      },
      {
        weekNum: 2,
        title: "Reconnaissance & Cryptography Foundations",
        description: "Perform target scanning, intelligence gathering, hashing, and encryption.",
        days: [
          { day: 8, title: "Passive OSINT gathering", task: "Gather public details on domains using whois tools, shodan search queries, and dnsdumpster listings.", resources: "OSINT Framework Guide" },
          { day: 9, title: "Active Enumeration & Subdomains", task: "Use Gobuster or Sublist3r to scan and list open subdirectories and subdomains of target systems.", resources: "Gobuster documentation" },
          { day: 10, title: "Symmetric vs Asymmetric Encryptions", task: "Understand encryption concepts. Generate local SSH key pairs and encrypt text blocks using AES-256.", resources: "Cryptography Crash Course" },
          { day: 11, title: "Hashing & Integrity checks", task: "Generate MD5, SHA-256 hashes of files, and check integrity signatures.", resources: "Integrity Verification guides" },
          { day: 12, title: "SSH & SSL/TLS Protocols", task: "Configure secure SSH keys on a server and examine SSL/TLS handshake sequences.", resources: "How SSL/TLS works" },
          { day: 13, title: "Hydra brute force scripting", task: "Run Hydra logins on an isolated FTP server sandbox using common wordlists.", resources: "Hydra User Manual" },
          { day: 14, title: "Vulnerability Scanning (Nessus/OpenVAS)", task: "Configure basic vulnerability scanners to run audits on local virtual machines.", resources: "Nessus Get Started Guide" }
        ]
      },
      {
        weekNum: 3,
        title: "Application Security & OWASP Top 10",
        description: "Study major software flaws including injections, cross-site scripts, and authentication vulnerabilities.",
        days: [
          { day: 15, title: "SQL Injections (SQLi)", task: "Practice SQL injection attacks on isolated sandboxes like DVWA, utilizing ' OR '1'='1 statements.", resources: "PortSwigger Web Security Academy" },
          { day: 16, title: "Cross-Site Scripting (XSS)", task: "Practice reflected, stored, and DOM-based XSS attacks on sandbox forms to trigger alert popups.", resources: "PortSwigger XSS tutorials" },
          { day: 17, title: "Broken Authentication", task: "Analyze session hijacking scenarios and session token predictability.", resources: "OWASP Broken Authentication Guide" },
          { day: 18, title: "Insecure Direct Object References (IDOR)", task: "Intercept web calls and modify URL query parameters to access unauthorized documents.", resources: "OWASP IDOR Guidelines" },
          { day: 19, title: "Security Misconfigurations", task: "Audit application directories to find default passwords, active directory lists, and standard error outputs.", resources: "OWASP Misconfiguration checks" },
          { day: 20, title: "Cross-Site Request Forgery (CSRF)", task: "Construct HTML forms designed to trigger background calls on authenticated systems.", resources: "PortSwigger CSRF tutorials" },
          { day: 21, title: "Burp Suite Proxy Basics", task: "Configure Burp Suite proxies, intercept browser requests, and modify HTTP headers on the fly.", resources: "Burp Suite Getting Started" }
        ]
      },
      {
        weekNum: 4,
        title: "System Exploitation & Incident Defense",
        description: "Practice Metasploit penetration workflows, audit access logs, configure firewalls, and prepare defenses.",
        days: [
          { day: 22, title: "Metasploit Framework basics", task: "Search, configure, and execute basic exploit payloads inside isolated sandboxes like Metasploitable.", resources: "Metasploit Unleashed guide" },
          { day: 23, title: "Privilege Escalation paths", task: "Identify misconfigured SUID permissions and exploit kernel vulnerabilities to gain root access.", resources: "Linux Privilege Escalation guides" },
          { day: 24, title: "Social Engineering concepts", task: "Analyze phishing layouts, credential harvesting flows, and human engineering defense rules.", resources: "Social Engineering Framework" },
          { day: 25, title: "Log Auditing & Analysis", task: "Audit Linux auth.log, Apache access logs, and Windows event logs to identify unauthorized login attempts.", resources: "Log analysis fundamentals" },
          { day: 26, title: "Intrusion Detection (Snort/Suricata)", task: "Install Snort locally and write basic alerting rules targeting ICMP pings and port scans.", resources: "Snort User Guide" },
          { day: 27, title: "Incident Response Framework", task: "Study the NIST Incident Handling stages (Preparation, Detection, Containment, Eradication, Recovery).", resources: "NIST SP 800-61 Rev. 2" },
          { day: 28, title: "Malware Analysis foundations", task: "Run basic static file sweeps using strings and virustotal scans on isolated files.", resources: "Practical Malware Analysis basics" },
          { day: 29, title: "Penetration Testing reports", task: "Compile testing logs into a standard security report mapping findings, severity ratings, and remediation steps.", resources: "Offensive Security Reporting Guidelines" },
          { day: 30, title: "Final Lab Assessment", task: "Complete a Capture-The-Flag (CTF) machine on TryHackMe or HackTheBox, documenting each phase.", resources: "TryHackMe or HackTheBox platforms" }
        ]
      }
    ],
    projects: [
      {
        difficulty: "Beginner",
        title: "NetSweep: Passive Network Audit Tool",
        techStack: ["Python", "Socket Library", "Argparse", "JSON"],
        summary: "Build an active port scanner in Python that checks ranges of host ports and logs open banners to JSON reports.",
        steps: [
          "Create a Python script accepting Target IPs and port bounds through argparse.",
          "Write multi-threaded connection functions utilizing socket.connect_ex.",
          "Capture and clean service banner signatures returned on open ports.",
          "Compile scanning outcomes into a structured JSON report.",
          "Configure error catches handles target timeouts and connection failures."
        ]
      },
      {
        difficulty: "Intermediate",
        title: "LogGuard: Real-Time Log Intrusion Detector",
        techStack: ["Python", "Regular Expressions", "Bash", "Discord Webhooks"],
        summary: "Develop a background daemon analyzing Linux auth logs, identifying brute force indicators, and sending Discord alerts.",
        steps: [
          "Write Python scripts tracking updates to /var/log/auth.log.",
          "Apply Regex sweeps catching failed password entries and target IPs.",
          "Implement counting mechanisms isolating IP addresses registering 5 failures in 60 seconds.",
          "Trigger discord webhooks appending matching alert cards with culprit IPs.",
          "Test security script using brute force logins."
        ]
      },
      {
        difficulty: "Advanced",
        title: "AppShield: Vulnerability Audit Scanner",
        techStack: ["Python", "Requests Library", "BeautifulSoup", "HTML5 Reports"],
        summary: "An automated web security auditing tool scanning pages for outdated headers, open directories, and potential XSS/SQLi input points.",
        steps: [
          "Build web spiders parsing page targets, mapping link lists, and locating input tags.",
          "Audit server response headers, highlighting absent security parameters (e.g. HSTS, X-Frame-Options).",
          "Inject safe SQLi and XSS payloads into forms, analyzing output reactions.",
          "Compile scan scores into an HTML report with severity grades.",
          "Set up environment configurations and document mitigations."
        ]
      }
    ],
    interviewPrep: {
      weeklyFocus: [
        "Week 1: TCP/IP configurations, handshake packets, standard port associations, and Nmap commands.",
        "Week 2: Passive/Active OSINT, encryption methods (symmetric/asymmetric) and hashing rules.",
        "Week 3: OWASP Top 10 details, XSS/SQLi mitigations, session token safety and proxy routing.",
        "Week 4: Exploitation setups, log checking steps, IDS architectures, and NIST incident response rules."
      ],
      qna: [
        {
          question: "Explain the difference between a vulnerability scan and a penetration test.",
          answer: "A vulnerability scan is an automated, high-level sweep that identifies and lists known security flaws in a system without exploiting them. A penetration test is an active, human-driven simulation of a cyberattack that seeks to actively exploit vulnerabilities to gain unauthorized system access, validating the real impact of the risks."
        },
        {
          question: "What is a Three-Way Handshake in TCP?",
          answer: "A three-way handshake establishes a TCP connection. 1. The client sends a SYN (Synchronize) packet to the server to initiate. 2. The server responds with a SYN-ACK packet, acknowledging the request. 3. The client replies with an ACK (Acknowledge) packet, establishing a stable, open connection."
        },
        {
          question: "Explain the difference between symmetric and asymmetric encryption.",
          answer: "Symmetric encryption uses a single shared secret key to both encrypt and decrypt data, making it fast but difficult to distribute keys securely. Asymmetric encryption uses a mathematically linked key pair: a public key for encryption (shared with anyone) and a private key for decryption (kept secret), resolving key sharing risks but requiring more computing overhead."
        },
        {
          question: "What is SQL Injection, and how do you prevent it?",
          answer: "SQL Injection occurs when malicious SQL statements are inserted into web forms or input fields, executing unauthorized database commands. You prevent it by using Prepared Statements (Parameterized Queries) to separate inputs from executable code, sanitizing inputs, implementing input validation, and applying least privilege access control to databases."
        },
        {
          question: "What is the difference between XSS and CSRF?",
          answer: "Cross-Site Scripting (XSS) injects malicious scripts directly into a trusted website, executing them in the victim's browser to steal cookies or session tokens. Cross-Site Request Forgery (CSRF) tricks an authenticated user's browser into executing unwanted actions on a trusted site where they are logged in, leveraging their active session."
        }
      ],
      flashcards: [
        { term: "Salting", definition: "Adding random strings to passwords before hashing to protect against Rainbow Table lookup attacks." },
        { term: "IDS", definition: "Intrusion Detection System - A tool that monitors network traffic for suspicious activity and alerts security teams." },
        { term: "Least Privilege", definition: "A security principle restricting users' access rights strictly to the minimum resources needed to perform their jobs." },
        { term: "Port 22", definition: "The default network port reserved for Secure Shell (SSH) encrypted remote login connections." },
        { term: "Social Engineering", definition: "Psychological manipulation techniques that trick users into revealing confidential information or performing actions." }
      ]
    }
  },
  devops: {
    title: "DevOps & Cloud Infrastructure",
    description: "Automate code deployments, construct continuous integration pipelines, configure cloud instances, and manage scalable virtualized applications.",
    salaryTrend: "$90,000 - $160,000/yr",
    marketDemand: "Critical / High",
    difficulty: "Advanced",
    skills: [
      { name: "Linux Bash Scripts", category: "Core" },
      { name: "Git Version Control", category: "Core" },
      { name: "CI/CD (GitHub Actions)", category: "Automation" },
      { name: "Docker Containerization", category: "Virtualization" },
      { name: "Kubernetes (Orchestration)", category: "Virtualization" },
      { name: "Terraform (IaC)", category: "Infrastructure" },
      { name: "AWS Cloud Services", category: "Cloud" },
      { name: "Nginx Web Server", category: "Server" },
      { name: "Prometheus & Grafana", category: "Monitoring" },
      { name: "Ansible Configuration", category: "Automation" },
      { name: "YAML / JSON schemas", category: "Core" },
      { name: "Build & Release Tools", category: "Automation" }
    ],
    weeks: [
      {
        weekNum: 1,
        title: "Linux, Bash Scripting & Git Workflows",
        description: "Master advanced shell operations, automation scripting, and collaborative version control workflows.",
        days: [
          { day: 1, title: "Linux Shell Scripting & Pipes", task: "Write Bash scripts utilizing loops, arguments, and pipelines to aggregate system resource usage.", resources: "Learn Linux Terminal fundamentals" },
          { day: 2, title: "Bash Automation Loops", task: "Create scripts to automate file backups, compress directories, and clean logs.", resources: "Bash Scripting Tutorials" },
          { day: 3, title: "Advanced Git Branching", task: "Practice git merging, resolving conflicts, rebase commands, and cherry-picking commits.", resources: "Atlassian Git Tutorials" },
          { day: 4, title: "Git Hooks & Automations", task: "Configure local pre-commit hooks to validate code linting before permitting commits.", resources: "Git Hooks documentation" },
          { day: 5, title: "SSH Configurations & Key Auth", task: "Create custom SSH config files and deploy key auth across servers.", resources: "SSH Key setups" },
          { day: 6, title: "Nginx Server configuration", task: "Install Nginx locally, configuring reverse proxy routing, server blocks, and redirect structures.", resources: "Nginx Beginner Guide" },
          { day: 7, title: "Weekly Automation Review", task: "Create a Bash automation toolkit that runs health checks and tests network speeds, logging outputs to files.", resources: "DevOps Scripting samples" }
        ]
      },
      {
        weekNum: 2,
        title: "Docker Containerization & Multi-Container Apps",
        description: "Master container building, file system overlays, image optimization, and orchestration utilizing Docker Compose.",
        days: [
          { day: 8, title: "Docker Engine & Hub", task: "Install Docker, pull official images, inspect ports, and manage container lifecycles.", resources: "Docker Docs: Get Started" },
          { day: 9, title: "Writing clean Dockerfiles", task: "Write a multi-stage Dockerfile for a React or Node application, optimizing layer caching and reducing image size.", resources: "Docker Docs: Dockerfile Best Practices" },
          { day: 10, title: "Docker Volumes & Persistences", task: "Run container systems linking local volumes to preserve log tables across restarts.", resources: "Docker Docs: Manage Data in Containers" },
          { day: 11, title: "Docker Network configs", task: "Establish isolated bridges connecting separate containers safely.", resources: "Docker Network Guides" },
          { day: 12, title: "Docker Compose orchestration", task: "Write a docker-compose.yml mapping frontend web, backend API, and database services in a single file.", resources: "Docker Compose Reference" },
          { day: 13, title: "Container Security Auditing", task: "Audit Docker images for vulnerabilities using tools like Trivy or Docker Scout.", resources: "Trivy Container Auditing" },
          { day: 14, title: "Publishing to Docker Hub", task: "Tag local images and push release versions to Docker Hub registries.", resources: "Docker Hub documentation" }
        ]
      },
      {
        weekNum: 3,
        title: "Continuous Integrations & AWS Cloud Services",
        description: "Construct CI/CD pipelines, configure cloud instances, and manage storage.",
        days: [
          { day: 15, title: "GitHub Actions CI basics", task: "Create basic GitHub workflow files compiling Node tests on push events.", resources: "GitHub Actions Docs: Quick Start" },
          { day: 16, title: "Configuring environment Secrets", task: "Manage encrypted GitHub Secrets and inject them into pipelines.", resources: "GitHub Actions: Encrypted Secrets" },
          { day: 17, title: "Self-Hosted Actions Runners", task: "Understand the configuration of self-hosted runners for localized builds.", resources: "GitHub Actions Runners guide" },
          { day: 18, title: "AWS EC2 Instance setup", task: "Launch an EC2 virtual machine, setting up security group firewalls permitting HTTP port access.", resources: "AWS EC2 Get Started Guide" },
          { day: 19, title: "AWS S3 Storage Buckets", task: "Configure secure S3 buckets, manage file uploads, and configure permissions.", resources: "AWS S3 Documentation" },
          { day: 20, title: "AWS IAM Roles & Permissions", task: "Design least-privilege IAM policies, creating roles for secure application access.", resources: "AWS IAM Guidelines" },
          { day: 21, title: "Application Cloud Deployment", task: "Deploy docker containers on cloud instances and configure Nginx routing.", resources: "Deploying Docker on AWS" }
        ]
      },
      {
        weekNum: 4,
        title: "Infrastructure as Code & Orchestration",
        description: "Write Terraform files, configure Kubernetes clusters, set up Prometheus monitoring, and manage deployments.",
        days: [
          { day: 22, title: "Terraform IaC basics", task: "Write Terraform configuration files deploying AWS EC2 instances.", resources: "HashiCorp Terraform Tutorials" },
          { day: 23, title: "Terraform State Management", task: "Manage Terraform state files, set up remote backend storage, and resolve resource conflicts.", resources: "Terraform State Guide" },
          { day: 24, title: "Kubernetes Cluster basics (Minikube)", task: "Install Minikube locally, inspecting pods, nodes, and cluster configurations.", resources: "Kubernetes: Hello Minikube" },
          { day: 25, title: "Kubernetes Deployments & Services", task: "Write YAML manifests mapping application pods, scaling replicas, and configuring LoadBalancer service routes.", resources: "Kubernetes: Deploying Applications" },
          { day: 26, title: "Kubernetes ConfigMaps & Secrets", task: "Manage environment configuration variables inside Kubernetes ConfigMaps.", resources: "Kubernetes Secrets Guide" },
          { day: 27, title: "Prometheus Monitoring integration", task: "Deploy Prometheus alerts gathering system metrics.", resources: "Prometheus Getting Started" },
          { day: 28, title: "Grafana Visualization Dashboards", task: "Connect Grafana dashboards to Prometheus to visualize resource utilization.", resources: "Grafana Tutorials: Dashboards" },
          { day: 29, title: "Ansible Playbooks configuration", task: "Write YAML playbooks automating packages across nodes.", resources: "Ansible User Guide" },
          { day: 30, title: "Production Cluster Launch", task: "Deploy full pipelines automatically spinning up Terraform servers, running tests, and pushing builds.", resources: "End-to-End GitOps Pipelines" }
        ]
      }
    ],
    projects: [
      {
        difficulty: "Beginner",
        title: "DockerBox: Standardized Web Stack",
        techStack: ["Docker", "Docker-Compose", "Node.js", "Express", "Nginx"],
        summary: "Create a containerized Express API server routed behind an Nginx reverse proxy using Docker-Compose configurations.",
        steps: [
          "Write multi-stage Dockerfiles compiling Express environments.",
          "Write Nginx configuration files routing public HTTP traffic to API ports.",
          "Assemble docker-compose.yml mapping containers and configuring environment variables.",
          "Define network linkages and volume mounts preserving logs.",
          "Test setup locally."
        ]
      },
      {
        difficulty: "Intermediate",
        title: "GitPipe: Continuous Integration Pipeline",
        techStack: ["GitHub Actions", "ESLint", "NodeJS", "Docker Hub", "Slack Webhooks"],
        summary: "Assemble a GitHub Actions pipeline validating code styling, running tests, compiling Docker images, and pushing releases.",
        steps: [
          "Create a .github/workflows/ci.yml configuration mapping actions.",
          "Write steps validating linting and testing project builds.",
          "Add Docker login steps utilizing encrypted GitHub secrets.",
          "Build and push tagged release images to Docker Hub.",
          "Integrate Slack webhooks pushing build status alerts to channels."
        ]
      },
      {
        difficulty: "Advanced",
        title: "CloudScale: Infrastructure as Code Deployer",
        techStack: ["Terraform", "AWS", "Ansible", "Kubernetes (EKS)", "Prometheus", "Grafana"],
        summary: "An automated cloud infrastructure pipeline deploying secure AWS servers, configuring node systems, and launching Kubernetes containers with real-time monitoring.",
        steps: [
          "Write Terraform files deploying secure AWS VPC networks, routing tables, and EC2 nodes.",
          "Write Ansible playbooks installing Docker and essential packages on spawned servers.",
          "Assemble Kubernetes manifests managing container replicas and load balancing.",
          "Deploy Prometheus and Grafana instances mapping metric graphs.",
          "Document resource scaling guidelines."
        ]
      }
    ],
    interviewPrep: {
      weeklyFocus: [
        "Week 1: Linux shell scripting commands, Git workflow rules, conflict resolutions, and server setups.",
        "Week 2: Docker architectures, custom multi-stage Dockerfile design, and docker-compose configurations.",
        "Week 3: CI/CD design rules, runner parameters, AWS cloud resources and access roles.",
        "Week 4: Terraform configurations, state files, Kubernetes cluster setups, and monitoring layouts."
      ],
      qna: [
        {
          question: "Explain the concept of Continuous Integration (CI) and Continuous Deployment (CD).",
          answer: "Continuous Integration (CI) is the practice of automating the integration of code changes from multiple contributors into a single repository, running automated builds and tests on every push. Continuous Deployment (CD) automates the release of that validated code to production environments, ensuring rapid, reliable delivery."
        },
        {
          question: "What is a multi-stage Docker build, and why is it used?",
          answer: "A multi-stage Docker build uses multiple FROM instructions in a single Dockerfile. It allows developers to compile code in a heavy build environment with all necessary dependencies, and then copy only the compiled production assets into a separate, lightweight runtime image (e.g. alpine), drastically reducing final image size."
        },
        {
          question: "Explain the purpose of the Terraform state file.",
          answer: "The Terraform state file (`terraform.tfstate`) serves as a single source of truth that maps real-world infrastructure resources to your configuration files. It tracks metadata and resource attributes, allowing Terraform to determine what changes are needed to reach the desired state during plan and apply steps."
        },
        {
          question: "What is a Kubernetes Pod, and how does it differ from a Docker Container?",
          answer: "A Docker Container is a single running process isolated in a sandbox. A Kubernetes Pod is the smallest deployable unit in Kubernetes, representing a single instance of a running process. A Pod can contain one or more tightly coupled Docker containers that share the same storage volumes, network namespace, and IP address."
        },
        {
          question: "What is GitOps, and how does it work?",
          answer: "GitOps is an operational framework that uses Git repositories as the single source of truth for infrastructure and application configurations. Changes to infrastructure (such as Kubernetes manifests) are proposed via Pull Requests. Once approved and merged, automated tools (like ArgoCD) synchronize the live system's state with the Git repository."
        }
      ],
      flashcards: [
        { term: "IaC", definition: "Infrastructure as Code - Managing and provisioning infrastructure through machine-readable configuration files." },
        { term: "Docker Volume", definition: "A mechanism for persisting data generated and used by Docker containers, isolated from the container lifecycle." },
        { term: "Prometheus", definition: "An open-source monitoring and alerting toolkit that collects metrics as time-series data." },
        { term: "YAML", definition: "A human-readable data serialization language commonly used for configuration files (Docker, Kubernetes)." },
        { term: "ConfigMap", definition: "A Kubernetes API object used to store non-confidential key-value configuration data." }
      ]
    }
  },
  cloud: {
    title: "Cloud Computing & Architecture",
    description: "Design secure, resilient, and highly available cloud infrastructures, manage serverless services, configure networking, and implement cloud security standards.",
    salaryTrend: "$90,000 - $155,000/yr",
    marketDemand: "High / Consistent",
    difficulty: "Advanced",
    skills: [
      { name: "AWS Cloud Platform", category: "Cloud" },
      { name: "Cloud Security (IAM)", category: "Security" },
      { name: "Virtual Private Cloud (VPC)", category: "Networking" },
      { name: "Serverless (AWS Lambda)", category: "Development" },
      { name: "NoSQL (DynamoDB)", category: "Database" },
      { name: "Load Balancing & Scaling", category: "Architecture" },
      { name: "Infrastructure as Code", category: "IaC" },
      { name: "Docker Containerization", category: "Virtualization" },
      { name: "Relational Databases (RDS)", category: "Database" },
      { name: "Content Delivery (CloudFront)", category: "Performance" },
      { name: "Cloud Monitoring (CloudWatch)", category: "Operations" },
      { name: "DNS Routing (Route53)", category: "Networking" }
    ],
    weeks: [
      {
        weekNum: 1,
        title: "Cloud Core Concepts & Global Infrastructure",
        description: "Master foundational cloud models, AWS Global Infrastructure, IAM policies, and basic compute resources.",
        days: [
          { day: 1, title: "Cloud Service Models (IaaS, PaaS, SaaS)", task: "Compare infrastructure, platform, and software models, detailing their shared responsibility paradigms.", resources: "AWS: Cloud Computing Basics" },
          { day: 2, title: "AWS Regions & Availability Zones", task: "Map AWS global infrastructure, understanding latency and high-availability design.", resources: "AWS Global Infrastructure overview" },
          { day: 3, title: "IAM Users, Groups & Policies", task: "Configure IAM permissions, writing custom JSON policies enforcing the principle of least privilege.", resources: "AWS IAM User Guide" },
          { day: 4, title: "AWS EC2 Compute basics", task: "Launch an EC2 Linux instance, configure security key pairs, and connect via SSH.", resources: "AWS EC2 Getting Started" },
          { day: 5, title: "EC2 Security Groups", task: "Configure firewall access rules on security groups, restricting ports to authorized IPs.", resources: "AWS Security Groups guide" },
          { day: 6, title: "EBS Storage Volumes", task: "Attach and format Elastic Block Store volumes to EC2 instances, understanding backup snapshotting.", resources: "AWS EBS Documentation" },
          { day: 7, title: "Weekly Core Assessment", task: "Launch a static website on an EC2 instance behind a configured security group, documenting setup commands.", resources: "AWS Web Server guide" }
        ]
      },
      {
        weekNum: 2,
        title: "Virtual Private Clouds & Network Architecture",
        description: "Design isolated network topologies, subnets, route tables, gateway endpoints, and security lists.",
        days: [
          { day: 8, title: "VPC Subnets & IP allocation", task: "Design custom VPC networks containing isolated public and private subnet blocks.", resources: "AWS VPC User Guide" },
          { day: 9, title: "Internet Gateways & Route Tables", task: "Configure Internet Gateways and update route tables to enable public subnet internet access.", resources: "VPC Route Tables guide" },
          { day: 10, title: "NAT Gateways & Private outbound routes", task: "Deploy NAT Gateways in public subnets enabling private databases to download outbound updates safely.", resources: "VPC NAT Gateway documentation" },
          { day: 11, title: "Network Access Control Lists (NACLs)", task: "Configure stateless NACL rules to block specific subnets or traffic types at the subnet border.", resources: "NACLs vs Security Groups" },
          { day: 12, title: "VPC Peering & Endpoints", task: "Understand VPC peering connections and VPC endpoints for secure, internal cloud traffic.", resources: "VPC Peering tutorial" },
          { day: 13, title: "Elastic Load Balancer (ALB) setup", task: "Configure Application Load Balancers to distribute incoming HTTP connections across multiple targets.", resources: "AWS ALB Getting Started" },
          { day: 14, title: "Route 53 DNS Configurations", task: "Register mock domains, map Route 53 routing policies (latency, failover), and configure health checks.", resources: "AWS Route 53 guide" }
        ]
      },
      {
        weekNum: 3,
        title: "Serverless Architecture & Cloud Databases",
        description: "Master event-driven serverless functions, API gateways, object storage, and managed databases.",
        days: [
          { day: 15, title: "AWS S3 Object Storage", task: "Create secure S3 buckets, configure lifecycle rules, and set up bucket policies.", resources: "AWS S3 User Guide" },
          { day: 16, title: "CloudFront CDN integration", task: "Deploy a CloudFront distribution caching static S3 content at regional edge locations.", resources: "AWS CloudFront CDN tutorial" },
          { day: 17, title: "Relational Database Service (RDS)", task: "Launch a multi-AZ RDS PostgreSQL instance, linking security parameters to your VPC.", resources: "AWS RDS Getting Started" },
          { day: 18, title: "NoSQL with Amazon DynamoDB", task: "Configure high-throughput DynamoDB tables and perform partition key searches.", resources: "AWS DynamoDB Developer Guide" },
          { day: 19, title: "Serverless Functions (AWS Lambda)", task: "Write Lambda functions processing S3 file uploads dynamically in Python.", resources: "AWS Lambda Developer Guide" },
          { day: 20, title: "API Gateway Integration", task: "Link API Gateways to Lambda functions, establishing secure REST endpoints.", resources: "AWS API Gateway tutorial" },
          { day: 21, title: "Serverless Web Integration", task: "Assemble complete serverless APIs returning data from DynamoDB tables.", resources: "Building Serverless Apps on AWS" }
        ]
      },
      {
        weekNum: 4,
        title: "High Availability, Scaling & Monitoring Operations",
        description: "Implement auto-scaling policies, monitor system metrics, manage IaC templates, and optimize costs.",
        days: [
          { day: 22, title: "Auto Scaling Groups (ASG)", task: "Configure ASG profiles defining health check tolerances and launch templates.", resources: "AWS ASG User Guide" },
          { day: 23, title: "Scaling Policies (Dynamic/Predictive)", task: "Define metrics triggering ASG scaling events (e.g., CPU utilization > 70%).", resources: "AWS Scaling policies guide" },
          { day: 24, title: "CloudWatch Logs & Metrics", task: "Create CloudWatch alarms monitoring EC2 loads and sending notifications.", resources: "AWS CloudWatch User Guide" },
          { day: 25, title: "CloudTrail Auditing", task: "Audit cloud API logs using CloudTrail to track account modifications.", resources: "AWS CloudTrail guide" },
          { day: 26, title: "CloudFormation IaC templates", task: "Write basic CloudFormation templates deploying VPCs and EC2 instances.", resources: "AWS CloudFormation Developer Guide" },
          { day: 27, title: "Well-Architected Framework review", task: "Study the 6 pillars (Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability).", resources: "AWS Well-Architected Framework" },
          { day: 28, title: "Cloud Cost Optimization rules", task: "Analyze resource allocations, locating idle EC2 blocks and unattached volumes.", resources: "AWS Cost Explorer guide" },
          { day: 29, title: "Disaster Recovery strategies", task: "Design multi-region active-passive failover maps (Backup/Restore, Pilot Light, Warm Standby).", resources: "AWS Disaster Recovery whitepaper" },
          { day: 30, title: "Final Cloud Design deployment", task: "Assemble and document a complete multi-tier network architecture in a comprehensive README.", resources: "Awesome Cloud Architectures" }
        ]
      }
    ],
    projects: [
      {
        difficulty: "Beginner",
        title: "CloudVault: Static Web Portal",
        techStack: ["AWS S3", "CloudFront CDN", "Route 53", "HTML5/CSS3"],
        summary: "Host a modern portfolio site inside a secure, edge-cached S3 bucket with SSL/TLS encryption.",
        steps: [
          "Create private S3 buckets uploading HTML and CSS resources.",
          "Configure CloudFront CDN distributions linking S3 access identities.",
          "Map Route 53 DNS records directing custom URLs to CDN endpoints.",
          "Install SSL certificates verifying domain connections.",
          "Verify performance speedups."
        ]
      },
      {
        difficulty: "Intermediate",
        title: "ScaleNet: Multi-Tier Resilient System",
        techStack: ["AWS VPC", "EC2", "RDS", "Application Load Balancer", "Auto Scaling"],
        summary: "Design and implement a secure, multi-tier VPC networking architecture with private databases and auto-scaling app servers.",
        steps: [
          "Deploy custom VPC networks dividing public and private subnets.",
          "Setup RDS databases isolated within private DB subnets.",
          "Create EC2 application launch templates mapping Nginx servers.",
          "Configure ALBs routing public HTTP traffic across zones.",
          "Establish ASGs running dynamic scaling rules linked to CPU utilization."
        ]
      },
      {
        difficulty: "Advanced",
        title: "EventFlow: Serverless API Platform",
        techStack: ["AWS Lambda", "API Gateway", "DynamoDB", "Cognito Auth", "S3", "Python"],
        summary: "Build a highly scalable serverless user registration and data management API, complete with Cognito authentication and DynamoDB integration.",
        steps: [
          "Set up Cognito User Pools securing frontend access tokens.",
          "Create DynamoDB schemas tracking user transaction tables.",
          "Write Python Lambda functions executing database queries.",
          "Establish API Gateways securing REST endpoints behind Cognito Authorizers.",
          "Verify serverless scaling performance."
        ]
      }
    ],
    interviewPrep: {
      weeklyFocus: [
        "Week 1: Cloud models, shared responsibility rules, IAM permissions, and EC2 configurations.",
        "Week 2: VPC design layouts, public/private subnets, NACLs vs Security Groups, and Load Balancers.",
        "Week 3: Managed databases, serverless setups, Lambda API integrations, and CDN caching.",
        "Week 4: Cost optimizations, auto-scaling configurations, CloudWatch metrics, and disaster recovery strategies."
      ],
      qna: [
        {
          question: "Explain the difference between a Security Group and a NACL in AWS VPC.",
          answer: "A Security Group is stateful (allowing return traffic automatically), operates at the instance level (EC2), and supports allow rules only. A Network Access Control List (NACL) is stateless (requiring explicit outbound rules), operates at the subnet boundary level, and supports both allow and deny rules."
        },
        {
          question: "What is the AWS Shared Responsibility Model?",
          answer: "AWS is responsible for security 'of' the cloud (hardware, global infrastructure, virtualization layer). The customer is responsible for security 'in' the cloud (data protection, IAM configurations, operating systems, firewall rules, and application code)."
        },
        {
          question: "Explain the differences between S3, EBS, and EFS storage in AWS.",
          answer: "S3 is object storage accessible via web APIs, highly scalable, and ideal for static files. EBS is block storage designed for virtual machines (EC2), highly performant, and restricted to a single instance. EFS is file storage supporting network file systems, allowing thousands of EC2 instances to read/write concurrently."
        },
        {
          question: "What is an Application Load Balancer (ALB), and how does it route traffic?",
          answer: "An ALB operates at Layer 7 (Application) of the OSI model. It inspects incoming HTTP/HTTPS traffic, routing requests to specific target groups based on path rules (e.g. `/api`), hostnames, or query parameters, supporting advanced microservices configurations."
        },
        {
          question: "Explain the difference between vertical scaling and horizontal scaling.",
          answer: "Vertical scaling (scaling up) increases the capacity of an existing server by adding more resources (CPU, RAM). Horizontal scaling (scaling out) adds more servers to the resource pool, distributing load across instances and improving redundancy."
        }
      ],
      flashcards: [
        { term: "Serverless", definition: "A cloud execution model where the cloud provider dynamically manages the allocation of machine resources." },
        { term: "Edge Location", definition: "A site where content is cached closer to users in a CDN (like CloudFront) to reduce latency." },
        { term: "Auto Scaling", definition: "A service that automatically adjusts compute resources based on defined capacity rules." },
        { term: "Multi-AZ", definition: "Deploying resources across multiple Availability Zones to ensure high availability and disaster recovery." },
        { term: "IAM", definition: "Identity and Access Management - A framework for securing access to cloud services." }
      ]
    }
  }
};

/**
 * Custom tailored roadmap logic based on student parameters.
 */
function tailorRoadmap(pathKey, background, pace) {
  const original = ROADMAP_PRESETS[pathKey] || ROADMAP_PRESETS.webdev;
  
  // Clone to avoid mutation
  const customized = JSON.parse(JSON.stringify(original));
  
  // Adjust based on background
  if (background.toLowerCase().includes("non-cs") || background.toLowerCase().includes("beginner") || background.toLowerCase().includes("1st year")) {
    customized.difficulty = "Beginner Friendly (Adapted)";
    // Insert prep tasks in week 1
    customized.weeks[0].days.unshift({
      day: 0,
      title: "Core Computer Science Concepts Check",
      task: "Spend 2 hours learning how computers process memory, what compiler scripts do, and how basic command terminals execute paths.",
      resources: "Crash Course Computer Science"
    });
    // Cap at 30 days
    customized.weeks[0].days = customized.weeks[0].days.slice(0, 7);
  }
  
  // Adjust based on pace
  let hourRequirement = "3 hours/day";
  if (pace.toLowerCase() === "slow") {
    hourRequirement = "1-2 hours/day";
    customized.weeks.forEach(w => {
      w.days.forEach(d => {
        d.task = "[Paced Selection] " + d.task + " (Break tasks in half if needed).";
      });
    });
  } else if (pace.toLowerCase() === "intense") {
    hourRequirement = "5+ hours/day (Fast Track)";
    customized.weeks.forEach(w => {
      w.days.forEach(d => {
        d.task = d.task + " | Challenge: Search for advanced implementation techniques on GitHub.";
      });
    });
  }
  
  customized.hourRequirement = hourRequirement;
  return customized;
}

// Make available globally or in node environment
if (typeof module !== "undefined" && typeof module.exports !== "undefined") {
  module.exports = { ROADMAP_PRESETS, tailorRoadmap };
}
