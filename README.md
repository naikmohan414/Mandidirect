# MandiDirect — Intelligent Farmer-to-Market Direct Trading & Live Bidding Platform

> **Live Working Demo (24/7 Public, Zero Password):** https://mandidirect-live.netlify.app  
> **Sample Scannable QR Traceability Passport:** https://mandidirect-live.netlify.app/?trace=AGRI-RCPT-2026-0001  
> **6-Slide Pitch Presentation:** `MandiDirect_6Slide_Pitch.pptx` *(included in this package)*

---

## 1. Problem Statement
Smallholder Indian farmers routinely lose **25%–40% of their harvest value** before produce reaches retail markets due to:
- **Multi-layer middleman commissions (8%–25%)** and opaque APMC mandi price discovery where farmers act as price-takers.
- **Lack of forward price intelligence**, causing distress sales during harvest gluts instead of peak-price windows.
- **Post-harvest spoilage & undetected crop diseases** (Tomato Early Blight, Paddy Leaf Blast, Arecanut Kole Roga) compounded by unpredicted rain.
- **Language & digital literacy barriers** — English-only, text-heavy agri-portals exclude regional-language farmers.
- **Payment defaults & rural fraud** — post-dated bounced cheques, fake UPI QR "receive payment" traps, and upfront truck-token scams.

---

## 2. Solution — MandiDirect
**MandiDirect** is a full-stack, zero-commission (`₹0` farmer registration and listing fees forever) direct agricultural trading platform featuring **strict Role-Based Privacy (RBAC)** and **14 integrated modules**:

- **Simple Farmer Mode ↔ Full Pro Bidding View:** Picture-first crop selection with spoken audio read-aloud for local farmers, plus a full stock-market WebSocket live order book for pro trading.
- **Real-Time Competitive Live Bidding:** Verified buyers bid against each other above APMC benchmarks with instant outbid notifications and private 1-to-1 negotiation.
- **Past, Present & Future Price Intelligence:** 30-day historical trends, live APMC vs. direct bidding spreads, +7/+14/+30-day **XGBoost** peak forecasts, and an interactive **Leaflet Geo-Profitability transport map**.
- **Live Weather + Spoilage Risk & Cold-Storage Profit Advisor:** Combines live Open-Meteo satellite weather, crop shelf-life, and XGBoost forecasts to recommend **Sell Today vs. Hold in KSWC Cold Storage** with exact extra profit math.
- **22-Language Localized Interface & Toll-Free Voice Helper (`1800-120-2474`):** Complete UI localization across all **22 Constitutionally Scheduled Indian Languages + English** (including RTL support), live microphone speech recognition, 1–6 IVR keypad, Missed-Call callback, and a **LangGraph 5-tool AI agent**.
- **AI Vision Crop Quality Grading & AI Crop Disease Photo Doctor:** Grades produce (Grade A/B/C, 0–100 score) and scans crop leaves for Karnataka diseases with spoken remedies in the farmer's chosen language.
- **Official 2025-26 Govt MSP Guardrail & 7-Scheme Matcher:** Automatically flags below-MSP bids and matches eligible Central & Karnataka schemes (*PM-KISAN, Raitha Siri & Krishi Bhagya, PMFBY, PM-KUSUM, KCC, e-NAM, MIDH*).
- **Dedicated Buyer Assess & Buy Desk + HMAC-SHA256 Prepaid Wallet:** 4-point buyer quality inspection, 1-click direct buy, optional wallet funding until settlement, tamper-proof cryptographic receipts, and transparent refunds.
- **QR Farm-to-Fork Traceability Passport & Printable PDF Invoice:** Every settled trade generates a scannable ISO SVG QR code proving origin, AI grade, and zero-middleman authenticity while shielding farmer phone numbers.
- **Farmer Scam Shield & Loyalty Rewards Store:** 0–100 AI scam offer analyzer, community fraud radar, and debt-free loyalty credits (`1 pt = ₹1` discount on sponsored sprayers, drip kits & bio-inputs).
- **Strict RBAC Privacy & Admin Governance Center:** Farmers cannot access Buyer APIs/UI (`403 Forbidden`), Buyers cannot access Farmer APIs/UI (`403 Forbidden`) with farmer phones redacted and rival buyers anonymized, while Admin oversees both portals.

---

## 3. Tech Stack
| Layer | Technologies |
| :--- | :--- |
| **Frontend & Mobile PWA** | React 18, Vite 5, Tailwind CSS, Recharts, Leaflet (OpenStreetMap), Socket.IO Client, Lucide Icons, Custom 22-Language `i18n` |
| **Backend & Real-Time API** | FastAPI (Python 3.12), Uvicorn ASGI, Python-SocketIO (WebSockets), Pydantic v2, JWT Auth, HMAC-SHA256 |
| **Database & Persistence** | SQLAlchemy ORM, SQLite (dev) / PostgreSQL-ready (16 normalized relational tables) |
| **ML, Vision & Voice AI** | XGBoost Regressor, scikit-learn, pandas, NumPy, Joblib, LangGraph, Pillow (PIL), Microsoft Edge Neural TTS (`edge-tts`), `gTTS`, MyMemory NMT |
| **Traceability & Cloud** | Pure-Python ISO SVG `qrcode`, Open-Meteo Satellite Weather API, Twilio TwiML / Exotel IVR Webhooks, Netlify Edge + Docker |

---

## 4. Datasets & External Data Sources
1. **Agmarknet Karnataka Historical Crop Prices (`ml/data/agmarknet_karnataka_prices.csv`):** 14,000+ daily modal, min, and max price records modeled across 8 major Karnataka APMCs (*Shivamogga, Bengaluru, Davangere, Mysuru, Hubballi-Dharwad, Mandya, Haveri/Byadgi, Belagavi*) and 8 core crops (*Tomato, Arecanut, Onion, Byadgi Chilli, Rice/Paddy, Wheat, Cotton, Sugarcane*) used to train the XGBoost forecasting model (`MAE: ₹0.866/kg`, `R²: 0.9999`).
2. **Open-Meteo Live Satellite Weather API:** Real-time district temperature, relative humidity, and 48-hour precipitation probability powering the Spoilage Risk & Cold-Storage Advisor.
3. **Official 2025-26 Government of India MSP & State Schemes Benchmarks:** CACP MSP rates, Karnataka Horticulture MIS floor prices, and FRUITS / PM-KISAN / PMFBY / PM-KUSUM / MIDH eligibility rules.
4. **Seeded Karnataka Agri-Trade & Scam Corpus (`backend/app/seed.py`, `backend/app/scam_detector.py`):** Realistic Shivamogga/Karnataka farmer, buyer, equipment sponsor, and rural fraud pattern datasets.

---

## 5. AI Tools & Models Used
- **XGBoost Regressor (`ml/train_model.py`, `ml/price_model.joblib`):** Time-series lag & seasonal price forecasting model predicting +7/+14/+30 day crop prices and peak selling dates.
- **LangGraph StateGraph Agent (`backend/app/agent.py`):** Autonomous 5-tool agricultural AI agent capable of checking prices, evaluating bids, scanning scams, and publishing crop listings conversationally.
- **Computer Vision (`PIL` RGB/HSV Analysis):** Farm-gate crop quality grading (`services.py`) and leaf disease chlorophyll/chlorosis/lesion diagnosis (`smart_agri.py`).
- **Multilingual Neural Speech & NMT (`multilingual.py`, `voice_call.py`):** Microsoft Edge Neural TTS (`kn-IN-SapnaNeural`, `hi-IN-SwaraNeural`, `ta-IN-PallaviNeural`, etc.) paired with chunked MyMemory / Bhashini / Gemini translation across 22 Indian languages.
- **AI Development Tools:** Google Antigravity IDE & Gemini-assisted full-stack engineering, hero artwork generation, automated end-to-end RBAC privacy verification, and Netlify deployment automation.

---

## 6. Setup Instructions (Run Locally)

### Option A — Instant Live Demo (No Install Needed)
Open **https://mandidirect-live.netlify.app** on any phone or desktop browser and test with **OTP `123456`**:
- **Farmer (Private Farmer Portal):** `9876543210` *(Ramesh Gowda)*
- **Buyer (Private Buyer Desk & Wallet):** `9988776655` *(Vikram Rao)*
- **Admin (Full Governance + Both Portals):** `9000000000` *(MandiDirect Admin)*

### Option B — Full-Stack Local Setup (Backend + Frontend)
**Prerequisites:** Python 3.10+ and Node.js 18+

1. **Start Backend (FastAPI + Socket.IO + XGBoost ML on Port `8080`):**
   ```powershell
   cd backend
   python -m venv .venv
   .\.venv\Scripts\pip.exe install -r requirements.txt
   .\.venv\Scripts\uvicorn.exe app.main:app --host 127.0.0.1 --port 8080 --reload
   ```
   - Swagger Interactive API Docs: `http://127.0.0.1:8080/docs`

2. **Start Frontend (React + Vite on Port `5173`):**
   ```powershell
   cd frontend
   npm.cmd install
   npm.cmd run dev
   ```
   - Open: `http://127.0.0.1:5173` *(or run `npm.cmd run build` to serve everything unified from `http://127.0.0.1:8080`)*

3. **Optional — Retrain XGBoost Model:**
   ```powershell
   .\backend\.venv\Scripts\python.exe ml\train_model.py
   ```
