# AgentForge — Custom AI Agents Builder
### InFynd AIM 2026 - Hackathon "36hrs" 

> Build a platform where anyone — with zero coding knowledge — can describe what they need and get a working AI agent built for them instantly.

---

## 🚀 Live Demo

Select your department role → Sign in with Google → Get your role-scoped AI agent workspace.

---

## 📋 What This Project Does

AgentForge is a no-code AI agent builder platform with **role-based access control**. A non-technical person from any department can:

1. **Select their role** — Sales, HR, Finance, Marketing, or Support
2. **Sign in with Google** — Real OAuth 2.0 authentication
3. **See their workspace** — Dashboard and agents scoped to their department only
4. **Describe their repetitive work** in plain language
5. **Get a fully configured agent** built instantly
6. **Deploy it with one click**

---

## 🗂 Folder Structure

```
ai-agents-builder/
│
├── index.html
├── vite.config.js
├── package.json
├── README.md
├── .gitignore
│
├── public/
│   └── favicon.svg
│
└── src/
    ├── main.jsx              # React root + GoogleOAuthProvider
    ├── App.jsx               # Router + Auth + Protected routes
    │
    ├── styles/
    │   └── globals.css       # Design tokens, fonts, animations
    │
    ├── hooks/
    │   ├── useAuth.jsx       # Auth context, role config, Google OAuth
    │   └── useAgents.jsx     # Agent state management
    │
    ├── components/
    │   ├── Layout.jsx        # Sidebar + topbar shell
    │   ├── Layout.css
    │   ├── AgentCard.jsx     # Reusable agent card component
    │   └── AgentCard.css
    │
    └── pages/
        ├── LandingPage.jsx   # Marketing/hero page
        ├── LandingPage.css
        ├── LoginPage.jsx     # Role picker + Google sign-in
        ├── LoginPage.css
        ├── DashboardPage.jsx # Role-scoped overview + stats
        ├── DashboardPage.css
        ├── BuilderPage.jsx   # Plain language → agent builder
        ├── BuilderPage.css
        ├── AgentsPage.jsx    # List + filter agents by role
        ├── AgentsPage.css
        ├── AgentDetailPage.jsx # Run history, config, settings
        └── AgentDetailPage.css
```

---

## 🔐 Role-Based Login Flow

```
/ (Landing Page)
    ↓ Click "Start Building" or "Sign In"
/login — Step 1: Pick your department role
    [Sales] [HR] [Finance] [Marketing] [Support]
    ↓ Select role
/login — Step 2: Sign in with Google (real OAuth)
    [Continue with Google]
    ↓ Authenticated
/dashboard — Role-scoped workspace
```

### Role Permissions

| Feature | Sales | HR | Finance | Marketing | Support |
|---------|-------|----|---------|-----------|---------|
| Dashboard | ✅ Own dept only | ✅ Own dept only | ✅ Own dept only | ✅ Own dept only | ✅ Own dept only |
| My Agents | ✅ Own dept only | ✅ Own dept only | ✅ Own dept only | ✅ Own dept only | ✅ Own dept only |
| Build Agent | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## ⚙️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | Frontend framework |
| React Router v6 | Client-side routing |
| Vite | Build tool |
| @react-oauth/google | Real Google OAuth 2.0 |
| jwt-decode | Decode Google JWT tokens |
| Lucide React | Icons |
| CSS Custom Properties | Design tokens & theming |

---

## 🛠 Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/Thirukumaran-Raj/AI-Build-Agent.git
cd AI-Build-Agent
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project → APIs & Services → Credentials
3. Create OAuth 2.0 Client ID (Web application)
4. Add authorized origins:
   ```
   http://localhost:5173
   http://localhost:5174
   ```
5. Copy your **Client ID**

### 4. Add your Google Client ID

Open `src/main.jsx` and replace the client ID:

```jsx
<GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID_HERE">
```

### 5. Run the project

```bash
npm run dev
```

Open → **http://localhost:5173**

---

## 🎯 Demo Flow (for judges)

1. Visit `/` — See the product landing page
2. Click **"Start Building"** → Goes to `/login`
3. Select a department role (e.g. **Sales**)
4. Click **"Continue with Google"** → Real Google popup
5. After login → Redirected to `/dashboard`
6. Dashboard shows only **Sales agents** and stats
7. Click **"Build New Agent"** → Goes to `/builder`
8. Type a plain-language description (or click a Sales example)
9. Watch the step-by-step build log → Preview → Deploy
10. Agent appears in **My Agents** — filtered to Sales only

---

## ✨ Key Features

### The Builder
- Plain language input → fully configured agent
- Auto-detects department, trigger type, tools needed
- Step-by-step animated build log
- Preview with tools, memory, knowledge base, guardrails
- One-click deploy

### Role-Based Access
- Each role sees only their department's agents
- Google OAuth with real user name/email/avatar
- Session persisted via sessionStorage
- Sign out clears session and Google token

### Safety Guardrails
- Data access scoped to department tools only
- Emails require human review before sending
- All actions logged and auditable
- Rate limiting to prevent runaway automation

### Beyond the Brief
- Persistent memory for agents that need context
- Knowledge base file uploads
- Agent sharing/marketplace architecture ready
- Proactive agent suggestions (roadmap)

---


## 🏆 The Measure of Success

> A non-technical person from Sales or HR sits down, selects their role, signs in with Google, describes their problem in 2 minutes, and walks away with an agent doing the work for them.

✅ This project satisfies that requirement.

---

*Built for InFynd AIM 2026 · March 19–20, 2026*
