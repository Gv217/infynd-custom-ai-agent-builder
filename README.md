# AgentForge — Custom AI Agents Builder
### InFynd AIM 2026 | Topic 2

> Build a platform where anyone — with zero coding knowledge — can describe what they need and get a working AI agent built for them instantly.

---

## What We Built

AgentForge is a no-code AI agent builder platform. A non-technical person from any department (Sales, HR, Marketing, Finance, Support) can:

1. **Describe their repetitive work** in plain language
2. **Get a fully configured agent** built instantly — with the right tools, trigger, memory, and guardrails
3. **Deploy it with one click** and watch it run

---

## Folder Structure

```
ai-agents-builder/
├── index.html                    # Entry HTML
├── vite.config.js                # Vite config
├── package.json
│
└── src/
    ├── main.jsx                  # React root
    ├── App.jsx                   # Router + providers
    │
    ├── hooks/
    │   └── useAgents.jsx         # Global agent state + build simulation
    │
    ├── components/
    │   ├── Layout.jsx            # Sidebar + topbar shell
    │   ├── Layout.css
    │   ├── AgentCard.jsx         # Reusable agent card
    │   └── AgentCard.css
    │
    ├── pages/
    │   ├── LandingPage.jsx       # Marketing/hero page
    │   ├── LandingPage.css
    │   ├── DashboardPage.jsx     # Overview + stats
    │   ├── DashboardPage.css
    │   ├── BuilderPage.jsx       # ⭐ Core — plain language → agent
    │   ├── BuilderPage.css
    │   ├── AgentsPage.jsx        # List + filter all agents
    │   ├── AgentsPage.css
    │   ├── AgentDetailPage.jsx   # Run history, settings, logs
    │   └── AgentDetailPage.css
    │
    └── styles/
        └── globals.css           # Design tokens, fonts, animations
```

---

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Hero, problem statement, features, CTA |
| `/dashboard` | Dashboard | Stats overview + all agents at a glance |
| `/builder` | Builder | Plain language → agent (core demo) |
| `/agents` | Agents List | Search, filter, manage all agents |
| `/agents/:id` | Agent Detail | Run history, config, settings |

---

## Key Features

### The Builder (Core Demo)
- User types a plain-language prompt describing their need
- Platform detects: department, trigger type, required tools
- Step-by-step build log shows the agent being created
- Preview shows: name, tools, trigger, memory, guardrails
- One-click deploy

### Beyond the Brief
- **Safety Guardrails**: Every agent has department-scoped data access, email review gates, full audit logs
- **Persistent Memory**: Agents can recall context from previous runs
- **Knowledge Base**: Upload PDFs/docs to give agents company-specific context
- **Agent Marketplace**: Agents can be shared across teams (architecture ready)
- **Clarification Flow**: Vague prompts trigger a clarification prompt instead of building poorly

### Thinking Beyond
- Proactive agent suggestions (platform could detect repetitive patterns)
- Privacy controls — Sales agents cannot access HR data
- Sharing/reuse — good agents can be published to a team marketplace
- Ambition: The Zapier of AI agents for enterprise teams

---

## Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

**Demo flow:**
1. Visit `/` to see the product pitch
2. Click "Build Your First Agent"
3. Type a plain-language description (or click an example)
4. Watch it build → preview → deploy
5. See your agent in `/agents` and click for full detail

---

## Tech Stack

- **React 18** + **React Router v6**
- **Vite** (build tool)
- **Lucide React** (icons)
- **CSS custom properties** (design tokens, no Tailwind dependency)
- **Framer Motion** (animations)

---

## The Measure of Success

> A non-technical person from Sales or HR sits down, describes their problem in 2 minutes, and walks away with an agent doing the work for them.

✅ This demo satisfies that requirement.

---

*Built for InFynd AIM 2026 · March 19–20, 2026*
