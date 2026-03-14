<p align="center">
  <img src="Hera+Logo.png" alt="Hera+ Logo" width="200"/>
</p>

<h1 align="center">Hera+</h1>

<p align="center">
  <strong>AI-Driven Medical Triage for Women's Health</strong><br/>
  Empowering women with validated biometric reports before medical appointments
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#workflow">Workflow</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#presage-sdk--docker">Presage SDK + Docker</a> •
  <a href="#environment-variables">Environment Variables</a> •
  <a href="#built-with">Built With</a>
</p>

---

## About

For years women's healthcare concerns have been overlooked and dismissed. **Hera+** is a healthcare triage app that empowers women by providing validated biometric reports before medical appointments and recording these reports so women can track their medical history.

Users answer preliminary questions about symptoms, medical history, and target areas, then conduct a **body scan using Presage** to capture real vitals. Hera+ generates a report with estimated vitals, health advocacy guidance, and a summary of how vital stats connect with listed symptoms. Reports are downloadable and can be shared with doctors. Past scans are time-stamped and stored, enabling users to track changes over time.

---

## Features

- **Anatomical Intake** — Interactive female anatomical body map with clickable regions and life-stage selection (Menstruating, Pregnant, Postpartum, Perimenopause, Menopause, Postmenopause)
- **Real-Time Biometric Scanning** — Camera-based vitals capture (BPM, HRV) powered by Presage SmartSpectra SDK via Docker
- **AI-Powered Triage** — Gemini API analyzes symptoms + biometrics with female-specific prompting to produce urgency-level reports
- **Therapeutic Voice Guidance** — ElevenLabs voice-over guides users through the scan phases
- **Validation Reports** — Downloadable reports with biometric proof, AI triage, recommendations, and urgency levels
- **Nearby Clinics** — OpenStreetMap + Leaflet.js integration showing nearby women's health clinics
- **Session History** — Track past scans with interactive trend charts (via Supabase)
- **User Authentication** — Secure sign-up/login with Supabase Auth

---

## Architecture

```
HeraPlus/
├── client/                          # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/              # Button, Card, Modal, Spinner
│   │   │   ├── intake/              # BodyMap, LifeStageSelector
│   │   │   ├── diagnostic/          # CameraView, BiometricOverlay, VoicePlayer
│   │   │   └── report/              # BiometricProof, TriageExplanation, ClinicMap
│   │   ├── pages/
│   │   │   ├── AuthPage.tsx         # Login/Signup
│   │   │   ├── IntakePage.tsx       # Symptom intake + body map
│   │   │   ├── DiagnosticSessionPage.tsx  # Camera scan
│   │   │   ├── ValidationReportPage.tsx   # AI-generated report
│   │   │   └── HistoryPage.tsx      # Past sessions & trend charts
│   │   ├── context/                 # AppContext, AuthContext, BiometricContext
│   │   ├── services/                # API client, Supabase CRUD
│   │   └── lib/                     # Supabase client setup
│   └── package.json
│
├── server/                          # Node.js Express Backend
│   ├── src/
│   │   ├── routes/                  # biometrics, diagnosis, voice, clinics
│   │   ├── services/                # Presage, Gemini, ElevenLabs, OpenStreetMap
│   │   └── prompts/                 # Female health triage system prompts
│   └── package.json
│
├── docker/
│   └── presage-engine.Dockerfile    # Presage SmartSpectra SDK container
├── docker-compose.presage.yml       # Docker Compose for Presage Engine
├── supabase/
│   └── schema.sql                   # Database schema with RLS policies
└── package.json                     # Root workspace (npm workspaces)
```

---

## Workflow

The app follows a **3-page clinical workflow**:

### 1️⃣ Intake Page (`/`)
- Select **life stage** (Menstruating, Pregnant, Postpartum, etc.)
- Tap on the **anatomical body map** to select affected regions (Head, Thyroid, Chest, Breast, Abdomen, Pelvic, Back, Extremities)
- Describe symptoms and set **severity** (1–10)
- Click **"Start Scan"** to proceed

### 2️⃣ Diagnostic Session Page (`/diagnostic`)
- Camera activates with a **face guide overlay**
- **Presage SDK** (via Docker) captures vitals over 30–60 seconds
- Real-time **BPM/HRV** displayed as overlay
- **ElevenLabs voice-over** guides through phases: welcome → positioning → scanning → midway → completing → complete
- Frames are collected and sent to the Presage Engine as a video for processing

### 3️⃣ Validation Report Page (`/report`)
- **Biometric proof card** — Average BPM, HRV range, scan confidence, source (Presage or Simulated)
- **AI triage explanation** — Urgency level (🔴 Emergency / 🟠 Urgent / 🟡 Moderate / 🟢 Low) with female-specific context
- **Recommendations** and potential conditions
- **Clinic map** — Leaflet.js map showing nearby women's health clinics
- **Download/Print** report for doctor visits

### Session History (`/history`)
- Browse past scans (time-stamped)
- Interactive **biometric trend charts** to track changes over time
- Share historical data with healthcare providers

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- **Docker** and **Docker Compose** (for Presage biometrics)
- **ffmpeg** (for building videos from captured frames)

### 1. Clone the Repository

```bash
git clone https://github.com/sanjukp6/Hera-Plus.git
cd Hera-Plus
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

**Root `.env`** (server-side):
```bash
GEMINI_API_KEY=your_gemini_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
PRESAGE_API_KEY=your_presage_api_key_here
PRESAGE_API_URL=http://localhost:8080/process-frame
PRESAGE_VIDEO_API_URL=http://localhost:8080/process-video
PORT=3001
```

**`client/.env`** (client-side):
```bash
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

See `.env.example` files in both `server/` and `client/` for templates.

### 4. Start the Presage Engine (Docker)

```bash
docker-compose -f docker-compose.presage.yml up -d
```

Verify it's running:
```bash
curl http://localhost:8080/health    # → OK
curl http://localhost:8080/status    # → JSON with SDK status
```

### 5. Run the Development Servers

```bash
npm run dev
```

This starts:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

> **Note:** Without Docker/Presage configured, the app falls back to **simulated vitals**. The UI shows `Vitals: Simulated` vs `Vitals: Presage` accordingly.

---

## Presage SDK + Docker

Hera+ uses the **Presage SmartSpectra SDK** to perform real biometric analysis (heart rate, HRV) from camera video. The SDK runs inside a **Docker container** — no SDK installation needed on your host machine.

### How It Works

```
┌──────────────┐    frames     ┌───────────────┐    video (MP4)   ┌──────────────────────┐
│  Browser      │ ──────────→  │  Node.js       │ ──────────────→ │  Presage Engine       │
│  (Camera)     │              │  Server        │                 │  (Docker Container)   │
│               │   overlay    │                │   vitals JSON   │  Ubuntu 22.04 +       │
│               │ ←────────── │                │ ←────────────── │  SmartSpectra C++ SDK │
└──────────────┘              └───────────────┘                  └──────────────────────┘
```

1. **During the scan** — The client captures camera frames and sends them (base64 JPEG) to the Node.js server. The server stores frames and returns mock readings for the live overlay.
2. **When the scan ends** — The server builds an MP4 from stored frames using **ffmpeg**, sends it to the Presage Engine at `/process-video`. The engine runs the SmartSpectra SDK and returns real vitals (BPM, HRV, breathing rate).
3. **Report generation** — Real vitals are used in the Gemini AI analysis for the final triage report.

### Docker Setup

The Presage Engine Docker configuration includes:

| File | Purpose |
|------|---------|
| `docker-compose.presage.yml` | Docker Compose config for the Presage Engine service |
| `docker/presage-engine.Dockerfile` | Dockerfile: Ubuntu 22.04 + Presage SmartSpectra SDK + HTTP server |
| `start-presage.bat` | Windows batch file to start the engine quickly |

#### Dockerfile Details

The [`presage-engine.Dockerfile`](docker/presage-engine.Dockerfile) does the following:

- Starts from **Ubuntu 22.04**
- Installs build tools, CMake 3.27+, and system dependencies
- Adds the **Presage SmartSpectra SDK** from the official PPA (`libsmartspectra-dev`, `libphysiologyedge-dev`)
- Clones the [deltahacks-12 presage-engine](https://github.com/seifotefa/deltahacks-12/tree/main/presage-engine) server code
- Downloads header-only dependencies (httplib, nlohmann/json)
- Builds the C++ engine and exposes port **8080**

#### Quick Start Commands

```bash
# Start the Presage Engine
docker-compose -f docker-compose.presage.yml up -d

# Check health
curl http://localhost:8080/health

# View logs
docker-compose -f docker-compose.presage.yml logs -f

# Stop the engine
docker-compose -f docker-compose.presage.yml down

# On Windows, use the batch file
start-presage.bat
```

### Alternative Presage Integration Options

| Method | Description | Env Var |
|--------|-------------|---------|
| **Docker Engine** (recommended) | Run SmartSpectra SDK in a container | `PRESAGE_VIDEO_API_URL` |
| **Per-frame HTTP API** | Direct POST per frame to a Presage-compatible endpoint | `PRESAGE_API_URL` |
| **C++ Bridge** | Spawn the SDK binary per scan session (Linux only) | `PRESAGE_BRIDGE_PATH` |
| **Simulated** (default) | Mock vitals — no setup needed | *(none)* |

> For full details on all integration options, see [`docs/PRESAGE_SDK.md`](docs/PRESAGE_SDK.md) and [`docs/PRESAGE_DOCKER.md`](docs/PRESAGE_DOCKER.md).

### For End Users

End users **do not** need Docker or any SDK installed. Once the server is deployed with the Presage Engine configured:
- Users simply open the app in a browser and grant camera access
- The server handles all Presage communication
- The UI shows **"Vitals: Presage"** when real analysis is active

---

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/api/biometrics/start` | Initialize a scan session |
| `POST` | `/api/biometrics/frame` | Process a video frame → return BPM/HRV |
| `POST` | `/api/biometrics/stop` | End scan, get biometric summary |
| `POST` | `/api/diagnosis/analyze` | Send intake + biometrics to Gemini for triage |
| `POST` | `/api/voice/stream` | Get ElevenLabs audio for scan phase |
| `GET`  | `/api/clinics/nearby` | Find nearby clinics via OpenStreetMap Overpass API |

---

## Environment Variables

### Server (root `.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | ✅ | Google Gemini API key for AI triage |
| `ELEVENLABS_API_KEY` | ✅ | ElevenLabs API key for voice guidance |
| `PRESAGE_API_KEY` | For real vitals | Presage API key from [physiology.presagetech.com](https://physiology.presagetech.com) |
| `PRESAGE_VIDEO_API_URL` | For Docker mode | Presage Engine URL (default: `http://localhost:8080/process-video`) |
| `PRESAGE_API_URL` | For per-frame mode | Presage per-frame API URL |
| `PORT` | Optional | Server port (default: `3001`) |

### Client (`client/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | ✅ | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | ✅ | Supabase anonymous key |

---

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the schema in [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `client/.env`

**Database tables:** `profiles`, `sessions`, `symptoms`, `biometric_summaries`, `diagnosis_results`

---

## Built With

| Technology | Purpose |
|-----------|---------|
| [React](https://react.dev/) + [Vite](https://vite.dev/) | Frontend framework & build tool |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS framework |
| [Node.js](https://nodejs.org) + Express | Backend server |
| [Presage SmartSpectra SDK](https://presagetechnologies.com/for-developers) | Camera-based biometrics (BPM, HRV) via Docker |
| [Google Gemini API](https://aistudio.google.com/) | AI-powered diagnostic triage |
| [ElevenLabs](https://elevenlabs.io/) | Therapeutic voice guidance |
| [Supabase](https://supabase.com/) | Authentication & PostgreSQL database |
| [Leaflet.js](https://leafletjs.com/) + OpenStreetMap | Clinic map (free, no API key) |
| [Docker](https://www.docker.com/) | Containerized Presage SDK engine |

---

## Authors

- **Emma Humphreys** — *Frontend development + Pitching* — [emqings](https://github.com/emqings)
- **Saldon Topjor** — *Full-stack development* — [topshelff](https://github.com/topshelff)
- **Sophie Atkinson** — *Backend development* — [shatkinson22](https://github.com/shatkinson22)
- **Sherry Sun** — *Backend development + Pitch slides* — [shersxn](https://github.com/shersxn)

---

## Acknowledgments & Credits

- All assets made by team members using Figma and Canva
- Presage Engine based on [deltahacks-12/presage-engine](https://github.com/seifotefa/deltahacks-12/tree/main/presage-engine)
- [Presage SmartSpectra SDK](https://docs.physiology.presagetech.com/cpp/index.html) — C++ SDK documentation

---

## License

This project was built during a hackathon. See the repository for license details.
