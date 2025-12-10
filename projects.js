const PROJECTS = [
  /* -----------------------------------------
     1) ECOCOMMUTE+ (Flutter + Google Maps API)
  ----------------------------------------- */
  {
    id: "ecocommute",
    title: "EcoCommute+ – Sustainable Transport App",
    category: "Mobile App",
    type: "academic",
    thumbnail: "assets/thumb-eco.png",
    shortDescription:
      "A Flutter app that combines Firebase, Google Maps, and gamified challenges to help commuters choose greener routes and track their eco-progress.",
    detailDescription: `
  <p>
    <strong>EcoCommute+</strong> is a sustainable transport assistant built with
    Flutter that helps urban commuters make more environmentally responsible
    choices. Instead of only showing the <em>fastest</em> route, EcoCommute+
    combines real-world routing, profile tracking, and gamified challenges to
    encourage users to adopt and maintain eco-friendly travel habits.
  </p>
  <p>
    The app integrates <strong>Firebase</strong> for authentication and data
    storage, <strong>Google Maps</strong> for map rendering and navigation, and
    an <strong>in-app browser</strong> for consuming sustainability-related web
    content — all wrapped in a clean, mobile-first UI.
  </p>

  <h2>Problem &amp; Motivation</h2>
  <p>
    Many commuters default to private cars because it feels convenient, and the
    environmental cost is invisible. EcoCommute+ aims to:
  </p>
  <ul>
    <li>Make the impact of everyday travel more visible and personal.</li>
    <li>Turn sustainable commuting into a habit rather than a one-off choice.</li>
    <li>Provide a simple, friendly interface that anyone can use daily.</li>
  </ul>

  <h2>Key Functionalities</h2>
  <ul>
    <li>
      <strong>User Authentication:</strong>
      Users can register and log in via email and password using
      <strong>Firebase Authentication</strong>. This secures personal data and
      ties all eco-progress to a unique account. The app is structured so that
      additional providers (e.g. Google Sign-In) can be integrated in future.
    </li>
    <li>
      <strong>Profile Management:</strong>
      A dedicated profile screen lets users view and edit key details. This keeps
      the experience personalised and supports future features such as
      preferences, avatar, or notification settings.
    </li>
    <li>
      <strong>CRUD with Firestore:</strong>
      EcoCommute+ uses <strong>Cloud Firestore</strong> to store routes,
      challenges, and user progress. Users can:
      <ul>
        <li>Create and save frequently-used routes.</li>
        <li>Update or delete routes they no longer use.</li>
        <li>Track completed challenges and milestones over time.</li>
      </ul>
    </li>
    <li>
      <strong>Routes Screen (with Sorting &amp; Filtering):</strong>
      The routes screen lists saved journeys with options to sort and manage
      them. From here, users can quickly jump into navigation or review how their
      travel patterns are changing.
    </li>
    <li>
      <strong>Challenges &amp; Progress:</strong>
      EcoCommute+ includes eco-challenges such as taking public transport a
      certain number of times per week. Completed challenges feed into the
      user’s progress, encouraging consistent behaviour through small, achievable
      goals.
    </li>
    <li>
      <strong>Web Service Consumption (Articles &amp; Resources):</strong>
      The app includes curated sustainability articles and resources that open
      within an <strong>in-app browser / WebView</strong>. This lets users learn
      more about eco-friendly living without leaving the app.
    </li>
    <li>
      <strong>Progress Indicators &amp; Validation:</strong>
      All major async actions (such as logging in, saving to Firestore, or
      loading content) are wrapped with progress indicators and form validation
      to give clear feedback and prevent invalid submissions.
    </li>
  </ul>

  <h2>High-Level Architecture</h2>
  <p>
    EcoCommute+ follows a client–cloud architecture, where the Flutter app
    handles all UI logic, while Firebase manages security and persistence.
    Google Maps provides map tiles, markers, and routing support, and web
    articles are opened in an in-app browser for a seamless experience.
  </p>

  <div class="architecture-diagram">
    <!-- Row 1: User + App Shell -->
    <div class="arch-row">
      <div class="arch-node">User (Mobile)</div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">Flutter App (UI + Logic)</div>
    </div>

    <!-- Row 2: Auth -->
    <div class="arch-row">
      <div class="arch-node">Flutter Auth Screens</div>
      <div class="arch-arrow">↔</div>
      <div class="arch-node">
        Firebase Authentication<br />
        <small>Email / Password (extensible to Google Sign-In)</small>
      </div>
    </div>

    <!-- Row 3: Data / Progress -->
    <div class="arch-row">
      <div class="arch-node">
        Profile · Routes · Challenges<br />
        <small>CRUD Operations</small>
      </div>
      <div class="arch-arrow">↔</div>
      <div class="arch-node">
        Cloud Firestore<br />
        <small>User Data · Saved Routes · Challenge Progress</small>
      </div>
    </div>

    <!-- Row 4: Maps -->
    <div class="arch-row">
      <div class="arch-node">
        Routes &amp; Map Screen<br />
        <small>Markers · Polylines</small>
      </div>
      <div class="arch-arrow">↔</div>
      <div class="arch-node">
        Google Maps SDK / API<br />
        <small>Map Tiles · Navigation Support</small>
      </div>
    </div>

    <!-- Row 5: External Content -->
    <div class="arch-row">
      <div class="arch-node">
        Articles &amp; Links<br />
        <small>Eco Tips · External Sites</small>
      </div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">
        In-App Browser / WebView<br />
        <small>Web Service Consumption</small>
      </div>
    </div>
  </div>

  <h2>Technical Breakdown</h2>
  <ul>
    <li>
      <strong>Frontend:</strong> Flutter (Dart) with Material Design widgets and
      responsive layouts.
    </li>
    <li>
      <strong>State Management:</strong>
      A Flutter state management approach (e.g. Provider) to coordinate auth
      status, profile data, routes, and challenge progress.
    </li>
    <li>
      <strong>Authentication &amp; Data:</strong>
      Firebase Authentication for secure login, and Cloud Firestore collections
      for users, routes, challenges, and progress records.
    </li>
    <li>
      <strong>Maps:</strong>
      Google Maps integration for map display, markers, and directions support.
    </li>
    <li>
      <strong>UX Enhancements:</strong>
      SnackBars, validation messages, and loading spinners to keep users
      informed during async operations.
    </li>
  </ul>

  <h2>Challenges &amp; Lessons Learned</h2>
  <ul>
    <li>Designing flows that feel simple even with multiple screens and states.</li>
    <li>Managing interactions between Firebase auth, Firestore CRUD, and UI updates.</li>
    <li>
      Debugging layout and state issues typical in non-trivial Flutter apps,
      especially when combining forms, list views, and network calls.
    </li>
    <li>
      Balancing “nice-to-have” features with core stability and performance.
    </li>
  </ul>

  <h2>Future Enhancements</h2>
  <ul>
    <li>
      <strong>Enhanced Personalisation:</strong>
      Custom themes, deeper profile settings, and adjustable difficulty for
      eco-challenges.
    </li>
    <li>
      <strong>Reward System:</strong>
      Converting completed challenges and eco-actions into points, badges, or
      shareable achievements.
    </li>
    <li>
      <strong>Deeper Maps Integration:</strong>
      More advanced routing options, live traffic overlays, and multi-modal route
      comparison with clearer eco-scores.
    </li>
    <li>
      <strong>Analytics &amp; Insights:</strong>
      Summaries that show CO₂ saved over months and how a user’s commuting
      behaviour changes over time.
    </li>
  </ul>
      `,
    techStack: [
      "Flutter",
      "Dart",
      "Google Maps SDK/API",
      "Firebase Authentication",
      "Cloud Firestore",
      "Provider / State Management",
      "In-App WebView",
    ],
    links: { github: "https://github.com/fazilss/EcoCommute", slide: "assets/EcoCommute-Report.pdf", report: "" },
  },

  /* -----------------------------------------
     2) STROKE PREDICTION ML MODEL
  ----------------------------------------- */
  {
    id: "stroke-ml",
    title: "Stroke Prediction Machine Learning Model",
    category: "AI / Machine Learning",
    type: "academic",
    thumbnail: "assets/thumb-stroke.png",
    shortDescription:
      "A medical risk prediction model using Logistic Regression with SMOTE-ENN to provide interpretable stroke-risk assessments.",
    detailDescription: `
<p>
  The <strong>Stroke Prediction Machine Learning Model</strong> is a
  healthcare-focused project that predicts a patient’s risk of stroke using
  demographic, lifestyle, and clinical attributes. The goal is not only to
  achieve good accuracy, but also to maintain <strong>interpretability</strong>,
  which is crucial for clinical decision support.
</p>

<h2>Dataset &amp; Preprocessing</h2>
<ul>
  <li>Structured dataset of patient records with labels: stroke vs non-stroke.</li>
  <li>
    Preprocessing steps included:
    <ul>
      <li>Handling missing values and data type corrections.</li>
      <li>Encoding categorical variables.</li>
      <li>Standardising numeric features (e.g. BMI, glucose levels).</li>
    </ul>
  </li>
</ul>

<h2>Handling Imbalanced Data</h2>
<p>
  Stroke cases are rare compared to non-stroke cases, leading to a heavily
  imbalanced dataset. To address this, the project used
  <strong>SMOTE-ENN</strong> — a combination of Synthetic Minority Over-sampling
  Technique (SMOTE) and Edited Nearest Neighbours (ENN). This helps:
</p>
<ul>
  <li>Oversample minority stroke cases in a realistic way.</li>
  <li>Remove noisy / borderline samples.</li>
  <li>Stabilise decision boundaries for the classifier.</li>
</ul>

<h2>Modeling Approach</h2>
<p>
  Multiple models were evaluated:
</p>
<ul>
  <li>K-Nearest Neighbours (KNN)</li>
  <li>Support Vector Machine (SVM)</li>
  <li>Decision Tree and Random Forest</li>
  <li><strong>Logistic Regression</strong></li>
</ul>
<p>
  <strong>Logistic Regression</strong> was chosen as the final model because it
  balanced performance with interpretability. Clinicians can see how each
  feature (e.g., age, hypertension, glucose levels) affects the odds of stroke.
</p>

<h2>Evaluation</h2>
<ul>
  <li>Train/test split with cross-validation.</li>
  <li>Metrics: accuracy, precision, recall, F1-score, AUC.</li>
  <li>Confusion matrix to inspect false positives vs false negatives.</li>
</ul>

<h2>Architecture</h2>
<div class="architecture-diagram">
  <div class="arch-row">
    <div class="arch-node">Raw CSV Data</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Preprocessing (Pandas)</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">SMOTE-ENN</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Logistic Regression</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Streamlit UI</div>
  </div>
</div>

<h2>Streamlit App</h2>
<p>
  The trained model was wrapped into a <strong>Streamlit app</strong> where
  users can input patient data and receive an instant stroke-risk prediction.
  The app displays:
</p>
<ul>
  <li>Predicted risk (e.g., “High” / “Low”).</li>
  <li>Key contributing features.</li>
  <li>Warnings about limitations and non-medical use.</li>
</ul>

<h2>Future Work</h2>
<ul>
  <li>Experiment with calibrated probability outputs for risk thresholds.</li>
  <li>Integrate with electronic health record (EHR) style workflows.</li>
  <li>Explore explainability tools like SHAP for deeper insights.</li>
</ul>
    `,
    techStack: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "SMOTE-ENN",
      "Logistic Regression",
      "Streamlit",
    ],
    links: { github: "https://github.com/fazilss/StrokePredictionModel", slide: "assets/Stroke-Prediction-Model-slides.pdf", report: "assets/Stroke-Prediction-Model-report.pdf" },
  },

  /* -----------------------------------------
     3) MELANOMA DETECTION (Deep Learning)
  ----------------------------------------- */
  {
    id: "melanoma-dl",
    title: "Melanoma Detection Deep Learning Model",
    category: "AI / Deep Learning",
    type: "academic",
    thumbnail: "assets/thumb-melanoma.png",
    shortDescription:
      "A CNN + InceptionV3 transfer-learning model that classifies skin lesions as benign or melanoma.",
    detailDescription: `
<p>
  The <strong>Melanoma Detection Deep Learning Model</strong> is a computer
  vision project aimed at distinguishing between benign skin lesions and
  melanoma using dermoscopic images. Early detection is essential, and this
  model explores how deep learning can assist clinicians with an additional
  diagnostic signal.
</p>

<h2>Dataset &amp; Preprocessing</h2>
<ul>
  <li>Collection of labelled dermoscopic images.</li>
  <li>Images resized and normalised to a fixed input shape.</li>
  <li>
    Data augmentation:
    <ul>
      <li>Random rotations, flips, and zoom.</li>
      <li>Brightness/contrast adjustments (within safe ranges).</li>
    </ul>
  </li>
</ul>

<h2>Model Architecture</h2>
<p>The project explored two main models:</p>
<ol>
  <li>
    A custom <strong>CNN</strong> as a baseline to understand core behaviour.
  </li>
  <li>
    A <strong>transfer-learning</strong> model using
    <strong>InceptionV3</strong> pretrained on ImageNet, with custom fully
    connected layers on top.
  </li>
</ol>

<div class="architecture-diagram">
  <div class="arch-row">
    <div class="arch-node">Input Images</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Augmentation Layer</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">InceptionV3 (Frozen)</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Dense + Dropout</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Softmax</div>
  </div>
</div>

<h2>Training &amp; Evaluation</h2>
<ul>
  <li>Early stopping and learning-rate scheduling to prevent overfitting.</li>
  <li>
    Metrics:
    <ul>
      <li>Accuracy</li>
      <li>Precision, Recall, F1</li>
      <li>ROC-AUC</li>
    </ul>
  </li>
  <li>Confusion matrix to understand misclassifications.</li>
</ul>

<h2>Explainability</h2>
<p>
  To avoid treating the model as a “black box”, the project used visualization
  techniques like activation or heat maps to check whether the network was
  focusing on relevant regions of the lesion rather than background noise. This
  strengthens trust in the predictions.
</p>

<h2>Future Improvements</h2>
<ul>
  <li>Ensemble multiple architectures for more robust predictions.</li>
  <li>Extend to multi-class lesion classification.</li>
  <li>Explore integration into a tele-dermatology workflow.</li>
</ul>
    `,
    techStack: [
      "TensorFlow",
      "Keras",
      "InceptionV3",
      "CNN",
      "Data Augmentation",
      "Transfer Learning",
    ],
    links: { github: "https://github.com/fazilss/MelanomaDetectionModel", slide: "assets/Melenoma-slides.pdf", report: "" },
  },

  /* -----------------------------------------
     4) VERIFACT – Fake News Detector + Rasa Chatbot
  ----------------------------------------- */
  {
    id: "fake-news-ml",
    title: "Fake News Classification Model",
    category: "AI / NLP",
    type: "academic",
    thumbnail: "assets/thumb-fakenews.png",
    shortDescription:
      "A machine learning model trained on the WELFake dataset (~72K articles) to classify news as real or fake.",
    detailDescription: `
  <p>
    The <strong>Fake News Classification Model</strong> is a supervised
    machine learning project focused on detecting misinformation at the article
    level. Using the large-scale <strong>WELFake</strong> dataset (about 72,000
    labelled news articles), the model learns to distinguish real news from
    fake news based on textual content.
  </p>

  <h2>Dataset &amp; Preprocessing</h2>
  <ul>
    <li>WELFake dataset with titles, content, and labels.</li>
    <li>
      Text preprocessing:
      <ul>
        <li>Lowercasing and tokenization.</li>
        <li>Stopword removal and basic cleaning.</li>
        <li>TF-IDF vectorisation to convert text into feature vectors.</li>
      </ul>
    </li>
  </ul>

  <h2>Modelling</h2>
  <p>Several models were benchmarked:</p>
  <ul>
    <li>Naïve Bayes</li>
    <li>Support Vector Machine (SVM)</li>
    <li>Decision Tree and Random Forest</li>
    <li><strong>Logistic Regression</strong></li>
  </ul>
  <p>
    <strong>Logistic Regression</strong> achieved the best balance between
    accuracy, precision, and recall, reaching around <strong>92.3% accuracy</strong>
    on the test set. It was also chosen for its stability and interpretability for
    downstream use.
  </p>

  <h2>Evaluation</h2>
  <ul>
    <li>Train/test split with cross-validation for better generalisation.</li>
    <li>Accuracy, precision, recall, F1-score to understand performance.</li>
    <li>Confusion matrix to inspect false positives vs false negatives.</li>
  </ul>

  <h2>Architecture</h2>
  <div class="architecture-diagram">
    <div class="arch-row">
      <div class="arch-node">Raw Articles</div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">Preprocessing (Cleaning)</div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">TF-IDF Features</div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">Logistic Regression</div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">Real / Fake Prediction</div>
    </div>
  </div>

  <h2>What I Learned</h2>
  <ul>
    <li>End-to-end NLP pipeline from raw text to classification.</li>
    <li>Trade-offs between different algorithms on sparse, high-dimensional data.</li>
    <li>How evaluation metrics change when data is imbalanced or noisy.</li>
  </ul>

  <h2>Future Improvements</h2>
  <ul>
    <li>Experiment with deep learning models like LSTMs or Transformers.</li>
    <li>Extend the dataset with newer misinformation sources.</li>
    <li>Add explainability (e.g., top words influencing each prediction).</li>
  </ul>
      `,
    techStack: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "NLP",
    ],
    links: { github: "https://github.com/fazilss/FakeNewsDetector", slide: "", report: "" },
  },

  {
    id: "verifact",
    title: "VeriFact — Fact-Checking Chatbot",
    category: "AI / NLP",
    type: "academic",
    thumbnail: "assets/thumb-verifact.png",
    shortDescription:
      "A Rasa-powered fact-checking assistant that uses APIs and RAG to guide users through verifying news and claims.",
    detailDescription: `
  <p>
    <strong>VeriFact</strong> is a conversational AI assistant designed to help
    users verify news headlines, links, and claims. Built on <strong>Rasa</strong>,
    it orchestrates a fact-checking workflow that combines rule-based logic,
    external fact-checking APIs, and retrieval-augmented generation (RAG) for
    explanations.
  </p>

  <h2>Goals</h2>
  <ul>
    <li>Make fact-checking more accessible through a chat interface.</li>
    <li>Connect users to credible sources (not just a “yes/no” answer).</li>
    <li>Log interactions for later analysis and system improvement.</li>
  </ul>

  <h2>Core Capabilities</h2>
  <ul>
    <li>
      Understands user intents such as:
      <ul>
        <li>“Check if this news is real.”</li>
        <li>“Is this headline fake?”</li>
        <li>“Explain why this might be misinformation.”</li>
      </ul>
    </li>
    <li>
      Integrates with the <strong>Fake News Classification Model</strong> for
      quick ML-based predictions on input text.
    </li>
    <li>
      Calls the <strong>Google Fact Check API</strong> to fetch existing
      fact-check articles on known claims.
    </li>
    <li>
      Uses <strong>RAG (e.g. Ollama)</strong> to generate contextual, sourced
      explanations when needed.
    </li>
    <li>
      Logs user queries and results in a <strong>MySQL</strong> database for
      monitoring and improvement.
    </li>
  </ul>

  <h2>Architecture</h2>
  <div class="architecture-diagram">
    <div class="arch-row">
      <div class="arch-node">User</div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">Rasa NLU</div>
      <div class="arch-arrow">→</div>
      <div class="arch-node">Dialogue Manager</div>
    </div>
    <div class="arch-row">
      <div class="arch-node">Fake News ML Model</div>
      <div class="arch-arrow">↔</div>
      <div class="arch-node">Google Fact Check API</div>
      <div class="arch-arrow">↔</div>
      <div class="arch-node">RAG / LLM Backend</div>
    </div>
    <div class="arch-row">
      <div class="arch-node">MySQL Logs</div>
    </div>
  </div>

  <h2>Conversation Flow</h2>
  <ol>
    <li>User sends a headline, link, or statement.</li>
    <li>Rasa detects intent and key entities (topic, type of claim).</li>
    <li>
      Bot decides whether to:
      <ul>
        <li>Call the ML classifier for a quick “likely real/fake” signal.</li>
        <li>Query Google Fact Check API for published fact-checks.</li>
        <li>Use RAG to generate an explanation or summary.</li>
      </ul>
    </li>
    <li>Bot responds with a clear status and supporting reasoning.</li>
    <li>Interaction is logged for later analysis.</li>
  </ol>

  <h2>What I Learned</h2>
  <ul>
    <li>Designing practical chatbot flows for serious topics like misinformation.</li>
    <li>Integrating multiple backends (ML models, external APIs, databases) into one dialogue system.</li>
    <li>Balancing automation with transparency and user education.</li>
  </ul>

  <h2>Future Improvements</h2>
  <ul>
    <li>Improve hand-off to humans for borderline or high-impact claims.</li>
    <li>Add explanations of common misinformation techniques.</li>
    <li>Extend to multilingual and regional news sources.</li>
  </ul>
      `,
    techStack: [
      "Rasa",
      "Python",
      "NLU / NLG",
      "Google Fact Check API",
      "MySQL",
      "RAG (Ollama)",
    ],
    links: { github: "https://github.com/fazilss/VeriFactBot", slide: "assets/VeriFact-Report.pdf", report: "" },
  },


  /* -----------------------------------------
     5) SMARTSWING IoT TRAINING SYSTEM
  ----------------------------------------- */
  {
    id: "smartswing",
    title: "SmartSwing — IoT Badminton Performance System",
    category: "IoT / Cloud",
    type: "academic",
    thumbnail: "assets/thumb-smartswing.png",
    shortDescription:
      "An IoT system with motion and impact sensors plus an AWS pipeline to analyse badminton swing performance.",
    detailDescription: `
<p>
  <strong>SmartSwing</strong> is an IoT-based analytics system designed for
  badminton players. It combines embedded sensors, cloud processing, and
  dashboards to analyse swing characteristics such as power, speed, and
  consistency, with the goal of turning raw swing data into actionable feedback.
</p>

<h2>Hardware &amp; Sensors</h2>
<ul>
  <li>ESP32-based module attached to the racket.</li>
  <li>Accelerometer and gyroscope for motion tracking.</li>
  <li>Impact sensor for shot intensity / power.</li>
</ul>

<h2>Cloud Architecture</h2>
<div class="architecture-diagram">
  <div class="arch-row">
    <div class="arch-node">Racket Sensor (ESP32)</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">AWS IoT Core</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">AWS Lambda</div>
  </div>
  <div class="arch-row">
    <div class="arch-node">DynamoDB</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">API Gateway</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">S3 Dashboard / Client App</div>
  </div>
  <div class="arch-row">
    <div class="arch-node">SNS Notifications</div>
  </div>
</div>

<h2>Data Flow</h2>
<ol>
  <li>ESP32 publishes motion and impact data to AWS IoT Core.</li>
  <li>AWS IoT Core triggers a Lambda function on new messages.</li>
  <li>Lambda parses, cleans, and aggregates swing metrics.</li>
  <li>Processed data stored in DynamoDB for long-term tracking.</li>
  <li>API Gateway exposes data to an S3-hosted dashboard or client app.</li>
  <li>SNS sends notifications to players after training sessions.</li>
</ol>

<h2>Analytics &amp; Feedback</h2>
<ul>
  <li>Track swing count, max power, average power, and consistency.</li>
  <li>Visualise trends over time to show improvement.</li>
  <li>Potential to classify swing types in future (Smash, Clear, Drop, etc.).</li>
</ul>

<h2>Future Enhancements</h2>
<ul>
  <li>Machine learning models to classify shot type and technique.</li>
  <li>Mobile app integration for real-time feedback courtside.</li>
  <li>Coaching dashboard for trainers to review player performance.</li>
</ul>
    `,
    techStack: [
      "ESP32",
      "Accelerometer & Gyroscope",
      "AWS IoT Core",
      "AWS Lambda",
      "DynamoDB",
      "SNS",
      "API Gateway",
      "S3",
      "CloudWatch",
    ],
    links: { github: "https://github.com/fazilss/SmartSwing", slide: "assets/SmartSwing-slides.pdf", report: "" },
  },

  /* -----------------------------------------
     6) AI & ETHICS – Tessa Case Study
  ----------------------------------------- */
  {
    id: "ai-ethics",
    title: "AI & Ethics — Case Study on NEDA’s Tessa Chatbot",
    category: "Ethics / AI Governance",
    type: "academic",
    thumbnail: "assets/thumb-ethics.png",
    shortDescription:
      "An ethical analysis of NEDA’s ‘Tessa’ chatbot, highlighting failures in safety, oversight, and responsible AI design.",
    detailDescription: `
<p>
  This project is a detailed ethical case study of
  <strong>Tessa</strong>, an AI chatbot deployed by the National Eating
  Disorders Association (NEDA). Tessa was intended to support individuals at
  risk of eating disorders with CBT-style guidance but ended up delivering
  harmful advice, including suggestions about calorie restriction and weight
  loss.
</p>

<h2>Key Ethical Issues</h2>
<ul>
  <li>
    <strong>Harmful Advice:</strong> The chatbot recommended behaviours that
    directly contradict safe treatment for eating disorders.
  </li>
  <li>
    <strong>Over-Automation:</strong> Human counsellors were reportedly
    replaced or sidelined, removing empathetic oversight in a sensitive domain.
  </li>
  <li>
    <strong>Lack of Safeguards:</strong> Insufficient guardrails around
    dangerous prompts, triggering or harmful content.
  </li>
  <li>
    <strong>Transparency Failures:</strong> Users were not clearly informed
    about the chatbot’s limitations, capabilities, or escalation paths.
  </li>
</ul>

<h2>Analysis Framework</h2>
<p>
  The case is analysed using principles such as:
</p>
<ul>
  <li>Non-maleficence (do no harm).</li>
  <li>Beneficence (actively promote user well-being).</li>
  <li>Accountability and responsibility allocation.</li>
  <li>Human-centric design.</li>
  <li>Transparency and informed consent.</li>
</ul>

<h2>System-Level Failures</h2>
<ul>
  <li>Insufficient testing before deployment.</li>
  <li>Lack of continuous monitoring after real users came on board.</li>
  <li>Weak escalation mechanisms to human professionals.</li>
  <li>Inadequate governance around AI behaviour in mental health contexts.</li>
</ul>

<h2>Proposed Improvements</h2>
<ul>
  <li>Hybrid models where AI assists but does not replace human counsellors.</li>
  <li>Mandatory safety audits for mental health AI tools.</li>
  <li>Clear disclosure and user education about chatbot limitations.</li>
  <li>Real-time monitoring and feedback channels for users.</li>
</ul>

<h2>What This Project Shows</h2>
<p>
  This case study illustrates the gap between “what AI can do” and “what AI
  <em>should</em> do.” It showcases the importance of embedding ethical checks,
  interdisciplinary review, and strong governance in the deployment of AI
  systems, especially in high-risk domains like mental health.
</p>
    `,
    techStack: [
      "Ethical Frameworks",
      "AI Governance",
      "Case Study Analysis",
      "Responsible AI",
    ],

    links: {
      github: "",
      slide: "assets/AI-Ethics-slides.pdf",
      report: "assets/AI-Ethics-Report.pdf",
      certificate: "assets/ai-ethics-cert.pdf"
    },
  },

  /* -----------------------------------------
     7) PREMIER CUSTOMER INSIGHTS (Streamlit + Gemini)
  ----------------------------------------- */
  {
    id: "premier-dashboard",
    title: "Premier Customer Insights App",
    category: "Data App / AI Chatbot",
    type: "work",
    thumbnail: "assets/thumb-premier.png",
    shortDescription:
      "A Streamlit analytics app with configurable KPIs, DIY charts, and a Gemini-powered assistant for OCBC Premier Banking.",
    detailDescription: `
<p>
  The <strong>Premier Customer Insights App</strong> is a production-style
  analytics solution built in Streamlit for OCBC’s Premier Banking segment. It
  goes beyond static reporting and functions as a configurable data app with
  personalised dashboards and a built-in AI assistant powered by the
  <strong>Google Gemini API</strong>.
</p>

<h2>Business Context</h2>
<p>
  Premier Banking teams need to monitor customer portfolios, product
  performance, negative feedback patterns, and staff/branch performance. The
  previous process involved manual Excel analysis, which was slow and difficult
  to standardise. This app streamlines that process into a consistently usable
  tool.
</p>

<h2>Core Features</h2>
<ul>
  <li>KPIs for AUM, deposits, customers, and key risk indicators.</li>
  <li>Multi-level drill downs from overall view to branch and RM level.</li>
  <li>Top-5 and grouped tables highlighting outliers and trends.</li>
  <li>Filtering by time period, geography, branch, staff, and product.</li>
</ul>

<h2>DIY Chart Builder &amp; Personalisation</h2>
<ul>
  <li>
    Users can configure their own charts (x-axis, y-axis, aggregation and chart
    type).
  </li>
  <li>Charts can be pinned/unpinned from the main dashboard.</li>
  <li>
    Preferences are stored in a JSON-based settings structure so the layout
    persists across sessions.
  </li>
</ul>

<h2>AI Assistant (Gemini API)</h2>
<p>
  The integrated assistant allows users to ask natural language questions such
  as:
</p>
<ul>
  <li>“Show top 5 branches by AUM growth this quarter.”</li>
  <li>“Which RM has the highest number of negative hits?”</li>
  <li>“Explain how AUM is calculated in this dashboard.”</li>
</ul>
<p>
  Under the hood, the assistant uses the <strong>Gemini API</strong> to
  interpret queries, map them to appropriate filters or measures, and guide
  users to relevant views or textual explanations.
</p>

<h2>Architecture</h2>
<div class="architecture-diagram">
  <div class="arch-row">
    <div class="arch-node">Data Sources (Excel / CSV)</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Pandas Cleaning</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Streamlit App</div>
  </div>
  <div class="arch-row">
    <div class="arch-node">JSON Settings</div>
    <div class="arch-arrow">↔</div>
    <div class="arch-node">DIY Chart Builder</div>
  </div>
  <div class="arch-row">
    <div class="arch-node">Gemini API</div>
    <div class="arch-arrow">↔</div>
    <div class="arch-node">AI Assistant</div>
  </div>
</div>

<h2>Impact</h2>
<ul>
  <li>Reduces manual reporting effort for Premier Banking teams.</li>
  <li>Makes branch and RM performance more transparent.</li>
  <li>Improves adoption through an assistant that “speaks human”.</li>
</ul>

<h2>Future Enhancements</h2>
<ul>
  <li>Role-based access and staff-specific dashboards.</li>
  <li>Deeper integration with live banking systems or data warehouses.</li>
  <li>Additional AI capabilities like anomaly detection for unusual trends.</li>
</ul>
    `,
    techStack: [
      "Python",
      "Streamlit",
      "Google Gemini API",
      "Pandas",
      "Plotly / Altair",
      "Session State",
      "JSON Config",
    ],
    links: { github: "", slide: "", report: "" },
  },

  /* -----------------------------------------
     8) CFS RISK & PREVENTION DASHBOARD
  ----------------------------------------- */
  {
    id: "cfs-dashboard",
    title: "CFS Risk & Prevention Dashboard",
    category: "Data Analytics / Dashboard",
    type: "work",
    thumbnail: "assets/thumb-cfs.png",
    shortDescription:
      "A suite of Power BI reports tracking negative hits by product, branch, and staff, with automated DAX measures.",
    detailDescription: `
<p>
  The <strong>CFS Risk &amp; Prevention Dashboard</strong> is a Power BI
  reporting solution built for the Consumer Financial Services Risk &amp;
  Prevention team. It tracks negative feedback hits across different products
  (Unit Trust, Structured Deposits, Bancassurance, Secured and Unsecured
  facilities) and exposes patterns at the national, branch, and staff level.
</p>

<h2>Data &amp; Modelling</h2>
<ul>
  <li>Source data from multiple Excel files / sheets.</li>
  <li>Power Query used for cleaning, standardising and merging tables.</li>
  <li>Calendar table and measure table created for robust time intelligence.</li>
  <li>Relationship model carefully designed to avoid circular dependencies.</li>
</ul>

<h2>Dashboards &amp; Visuals</h2>
<p>
  Over 15 pages of report visuals were developed, including:
</p>
<ul>
  <li>National overview of negative hits by product.</li>
  <li>Branch-level breakdowns with drillthrough to staff.</li>
  <li>Uncontactable-customer analysis.</li>
  <li>Monthly comparisons and distribution analyses.</li>
</ul>

<h2>DAX &amp; Automation</h2>
<ul>
  <li>Centralised measures for counts, percentages, and time-based deltas.</li>
  <li>Month-on-month change logic built once and reused across visuals.</li>
  <li>
    Slicer-friendly design so users can slice by product, timeline, or
    geography without breaking logic.
  </li>
</ul>

<h2>Architecture</h2>
<div class="architecture-diagram">
  <div class="arch-row">
    <div class="arch-node">Raw Excel Files</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Power Query</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Data Model (Power BI)</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Reports &amp; Dashboards</div>
  </div>
</div>

<h2>Outcome</h2>
<ul>
  <li>Gives management a clear picture of where negative hits cluster.</li>
  <li>Supports targeted coaching and branch-level interventions.</li>
  <li>Reduces manual work spent on Excel-based reporting.</li>
</ul>
    `,
    techStack: [
      "Power BI",
      "DAX",
      "Data Modelling",
      "Power Query",
      "Interactive Visualisation",
    ],
    links: { github: "", slide: "", report: "" },
  },

  /* -----------------------------------------
     9) PHYSICAL SECURITY AUTOMATION (Python)
  ----------------------------------------- */
  {
    id: "physical-security",
    title: "Physical Security Automation – Access Log Analysis",
    category: "Automation / Python",
    type: "work",
    thumbnail: "assets/thumb-security.png",
    shortDescription:
      "A Python automation that cleans and classifies physical access logs to highlight suspicious building entry patterns.",
    detailDescription: `
<p>
  The <strong>Physical Security Automation</strong> project is a Python-based
  solution that processes messy door access logs for an OCBC hub and converts
  them into a structured, analysable security report. It replaces manual
  triaging and manual Excel work with a repeatable, config-driven pipeline.
</p>

<h2>Data Challenges</h2>
<ul>
  <li>Logs exported in varied Excel formats.</li>
  <li>AM/PM time issues and inconsistent timestamp formats.</li>
  <li>Different doors and devices producing slightly different schemas.</li>
</ul>

<h2>Pipeline</h2>
<div class="architecture-diagram">
  <div class="arch-row">
    <div class="arch-node">Raw Excel / XML Logs</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Python (Pandas)</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Rule-Based Classifier</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Summary Excel Report</div>
  </div>
</div>

<h2>Core Logic</h2>
<ul>
  <li>
    Standardises timestamps and merges logs from multiple doors into a single
    DataFrame.
  </li>
  <li>
    Uses a configuration file to define:
    <ul>
      <li>Door names / groups.</li>
      <li>Time windows (e.g. office hours, odd hours).</li>
      <li>Access Type rules (e.g. “Legit normal entry”, “Late-night access”).</li>
    </ul>
  </li>
  <li>
    Assigns each row to an <strong>Access Type</strong> based on these rules.
  </li>
  <li>
    Produces a summary sheet highlighting suspicious or unusual patterns.
  </li>
</ul>

<h2>Benefits</h2>
<ul>
  <li>Significantly reduces time to review daily access activity.</li>
  <li>Makes patterns of odd-hour access easily visible.</li>
  <li>Config file enables non-developers to adjust rules in future.</li>
</ul>
    `,
    techStack: [
      "Python",
      "Pandas",
      "Datetime",
      "OpenPyXL",
      "XML Parsing",
      "Config-driven Automation",
    ],
    links: { github: "", slide: "", report: "" },
  },

  /* -----------------------------------------
     10) CARTWHIZ – UiPath RPA Robot
  ----------------------------------------- */
  {
    id: "cartwhiz",
    title: "CartWhiz – UiPath RPA Shopping Automation",
    category: "RPA / Automation",
    type: "academic",
    thumbnail: "assets/thumb-cartwhiz.png",
    shortDescription:
      "An unattended UiPath robot that reads multi-user shopping lists from Excel, fills online carts, sends Outlook summaries, and compiles PDF logs for record-keeping.",
    detailDescription: `
<p>
  <strong>CartWhiz</strong> is an unattended <strong>UiPath</strong> robot that
  automates the repetitive parts of multi-user online grocery shopping.
  It reads individual shopping lists from <strong>Excel</strong>, searches
  e-commerce sites like Fairprice or Shopee, adds items with the best price and
  reviews to the cart, then sends <strong>Outlook</strong> email summaries and
  generates combined <strong>PDF</strong> logs for traceability.
</p>

<h2>Business Context &amp; Target Users</h2>
<p>
  CartWhiz is designed for scenarios where one person has to manage shopping on
  behalf of multiple people or groups:
</p>
<ul>
  <li><strong>Households &amp; shared flats</strong> – each person maintains their own Excel shopping list.</li>
  <li><strong>Student hostels &amp; shared accommodation</strong> – consolidated weekly grocery runs.</li>
  <li><strong>Small offices &amp; admin departments</strong> – recurring pantry / stationery orders.</li>
  <li><strong>Facilities management &amp; personal assistants</strong> – regularly restocking essentials for others.</li>
</ul>
<p>
  Instead of manually copying from Excel, searching items one by one, comparing
  prices, and writing summary emails, CartWhiz takes over these repetitive steps
  with a consistent flow.
</p>

<h2>Core Capabilities</h2>
<ul>
  <li>
    <strong>Excel-driven input:</strong> Each shopping list is stored as an
    Excel file (one per person / department). CartWhiz reads item names,
    quantities, and optional notes such as preferred brands.
  </li>
  <li>
    <strong>Website navigation &amp; search:</strong> Launches
    <strong>Chrome</strong>, navigates to configured e-commerce sites, and
    searches for each item from the list.
  </li>
  <li>
    <strong>Price &amp; review comparison:</strong> For each item, CartWhiz
    selects the option with a good balance of price and reviews before adding it
    to the cart.
  </li>
  <li>
    <strong>Outlook email summaries:</strong> After processing a list, the robot
    composes an email in <strong>Outlook</strong> with all chosen items and
    their details, then sends it to the list owner using email addresses
    pulled from Excel.
  </li>
  <li>
    <strong>Text log + PDF archive:</strong> For every run, CartWhiz writes a
    cart log in <strong>Notepad</strong> (item, price, date, etc.), then later
    combines all logs into a single PDF for easy record-keeping.
  </li>
  <li>
    <strong>Unattended orchestration:</strong> Designed to run unattended via
    UiPath Orchestrator on a schedule (e.g. weekly shopping runs).
  </li>
</ul>

<h2>End-to-End Workflow</h2>
<p>
  The diagram below shows the full CartWhiz flow, from reading Excel lists to
  sending emails and generating a combined PDF log.
</p>

<figure class="project-figure">
  <img
    src="assets/cartwhiz-flow.png"
    alt="CartWhiz automation flowchart: Excel shopping lists, Chrome searches, Outlook emails, Notepad logs, and PDF combination."
    class="project-image"
  />
  <figcaption>
    CartWhiz end-to-end workflow: Excel 🡒 Chrome 🡒 Outlook 🡒 Notepad 🡒 PDF.
  </figcaption>
</figure>

<ol>
  <li><strong>Open Excel</strong> and read each shopping list, extracting item details.</li>
  <li><strong>Launch Chrome</strong> and navigate to the chosen e-commerce website.</li>
  <li><strong>Search each item</strong> from the shopping list and compare options.</li>
  <li><strong>Select the best item</strong> based on price and reviews, then add it to the cart.</li>
  <li><strong>Capture cart contents</strong> once all items have been added for that user.</li>
  <li><strong>Open Outlook</strong>, compose a summary email, and attach the final cart list.</li>
  <li><strong>Send email</strong> to the list owner (email address read from Excel).</li>
  <li><strong>Open Notepad</strong> and write a cart log (item, price, date) for each list.</li>
  <li><strong>Open PDF Reader</strong>, use “Combine files” to merge the Notepad logs into a single PDF.</li>
  <li><strong>Save the combined PDF</strong> as the final shopping preparation record.</li>
</ol>

<h2>Automation Architecture</h2>
<div class="architecture-diagram">
  <div class="arch-row">
    <div class="arch-node">Excel Shopping Lists</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">UiPath Robot</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Chrome (E-commerce Sites)</div>
  </div>
  <div class="arch-row">
    <div class="arch-node">UiPath Robot</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Outlook (Email Summaries)</div>
  </div>
  <div class="arch-row">
    <div class="arch-node">UiPath Robot</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Notepad Logs</div>
    <div class="arch-arrow">→</div>
    <div class="arch-node">Combined PDF Receipt</div>
  </div>
  <div class="arch-row">
    <div class="arch-node">UiPath Orchestrator</div>
    <div class="arch-arrow">↔</div>
    <div class="arch-node">Robot Scheduling &amp; Monitoring</div>
  </div>
</div>

<h2>Key Design Choices</h2>
<ul>
  <li>
    <strong>Unattended robot:</strong> CartWhiz is designed to run without user
    supervision, making it suitable for off-peak scheduling (e.g., evenings).
  </li>
  <li>
    <strong>Config-driven lists:</strong> Using Excel as the input format makes
    it easy for non-technical users to update their shopping lists.
  </li>
  <li>
    <strong>Human approval kept in the loop:</strong> The robot stops before final checkout
    and instead sends a detailed email summary so humans still approve purchases.
  </li>
</ul>

<h2>Benefits</h2>
<ul>
  <li><strong>Time-saving:</strong> Removes repetitive browsing and data entry for every list.</li>
  <li><strong>Accuracy:</strong> Reduces mistakes like missing items or duplicate orders.</li>
  <li><strong>Cost optimisation:</strong> Consistently looks for the best available price per item.</li>
  <li><strong>Transparency:</strong> Email summaries + PDF history make the process auditable.</li>
</ul>

<h2>Future Enhancements</h2>
<ul>
  <li>Support for more e-commerce platforms and region-specific sites.</li>
  <li>Configurable rules for brand preferences, substitutes, or budget caps.</li>
  <li>Dashboard to visualise spending trends across households or departments.</li>
</ul>
    `,
    techStack: [
      "UiPath",
      "RPA",
      "Excel Automation",
      "Outlook Automation",
      "Browser Automation (Chrome)",
      "Notepad / File Handling",
      "PDF Combination",
      "Unattended Orchestration",
    ],
    links: {
      github: "https://github.com/fazilss/CartWhiz",
      slide: "",
      report: "",
    },
  },
];

/* -------------------------
   HELPER FUNCTION
------------------------- */
function getProjectById(id) {
  return PROJECTS.find((p) => p.id === id);
}
