# FollowUpAI — AI Sales Follow-Up Agent Platform

> **"No valuable sales prospect gets forgotten."**

**FollowUpAI** is a production-style, enterprise AI SaaS platform that analyzes sales interactions (calls, emails, and meetings), extracts explicit commitments and customer objections, calculates a 100-point AI lead score and coldness risk metric, determines the next best action, and crafts personalized multi-channel follow-up messages across email, LinkedIn, SMS, and interactive call scripts.

---

## 🌟 Key Product Features

### 1. Executive Intelligence Dashboard
* **6 Key Performance Metric Cards**: Active Prospects (`128`), Due Today (`23`), Overdue Follow-Ups (`8`), High-Intent Leads (`17`), Pipeline at Risk (`$420K`), and SLA Completion Rate (`87%`).
* **AI Sales Insights Ticker**: Actionable intelligence notifications on speed-to-lead benchmarks and deal risks.
* **Priority Follow-Ups Table**: Real-time queue ranked by AI lead urgency with 1-click **Draft & Send**, Snooze, and Complete actions.
* **Leads at Risk Radar**: Highlights high-value opportunities with prolonged inactivity and provides AI rescue prescriptions.
* **AI Recommended Next Best Actions**: Immediate high-impact revenue actions with full "Why AI recommends it" rationale.
* **Live Agent Activity Stream**: Live feed of ingested transcripts, generated recommendations, and sent follow-ups.

### 2. Follow-Up Execution Queue
* Multi-dimensional filtering by **Status** (*Overdue, Due Today, Upcoming, Waiting for Reply, Completed, Snoozed*), **Priority** (*Critical, High, Medium, Low*), **Sales Rep**, and **Min Intent Score**.
* Checkbox multi-select with batch operations, rescheduling date picker, and CSV export.

### 3. Prospect 360 & Intelligence View
* 3 Visual Intelligence Gauges: **Buying Intent** (`92%`), **Engagement Level** (`Strong`), and **Risk of Going Cold** (`88%`).
* Extracted checklists: **Key Requirements**, **Customer Pain Points**, and **Objections**.
* **Commitments Tracker**: Dedicated module comparing **Sales Rep Promises** (e.g. promised proposal by Friday) against **Buyer Commitments** (e.g. agreed to review with CFO on Monday).

### 4. Conversation Intelligence Hub
* Real-time **Multi-Agent AI Reasoning Pipeline**:
  1. *Conversation Analyzer Agent* tokenizes dialog and extracts requirements & objections.
  2. *Follow-Up Agent* detects spoken commitments and deadlines.
  3. *Decision Engine* computes 100-point lead scores and coldness risks.
  4. *Message Generator* pre-drafts contextual follow-up copy.
* Interactive presets for **Sarah Johnson @ Acme Corp**, **Marcus Vance @ TechNova**, and **Elena Rostova @ CloudScale**, with support for custom conversation ingestion.

### 5. Multi-Channel Message Studio & QuickSend Modal
* Channels: **Email** (with subject & body), **LinkedIn InMail**, **SMS**, and **Call Script with Objection Handling Playbook**.
* Tone Selection: `Professional`, `Friendly`, `Concise`, `Persuasive`.
* 1-Click Send and simulated delivery updating CRM status and reducing lead coldness risk.

### 6. Interactive Guided Demo Walkthrough (Sarah Johnson @ Acme Corp)
* 1-Click interactive tour demonstrating the complete missed-commitment detection and recovery workflow.

### 7. Sales Performance & Pipeline Analytics
* Conversion rate vs follow-up speed benchmarks (<2 hours: **48.5%** vs >72 hours: **5.1%**).
* Weekly SLA compliance trends and sales team leaderboard.

---

## 🛠️ Technology Stack

* **Frontend**: React 18+, TypeScript, Vite
* **Styling**: Tailwind CSS, Lucide Icons, Plus Jakarta Sans typography
* **Animations & Micro-interactions**: Custom CSS transitions, Canvas Confetti
* **Architecture**: Agent-Oriented Modular AI Services (`ConversationAnalyzer`, `FollowUpAgent`, `DecisionEngine`, `MessageGenerator`) with LocalStorage persistence

---

## 🚀 Getting Started Locally

### Prerequisites
* Node.js (v18 or higher)
* npm

### Installation & Run

```bash
# Clone the repository
git clone https://github.com/Uditrajput09/FollowUP_AI.git
cd FollowUP_AI

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

---

## 📄 License
MIT License
