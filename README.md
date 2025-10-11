# 🌾 Kisan-Drishti — AI-Powered Smart Agriculture Assistant

> **AI agent for instant plant disease diagnosis and multilingual, location-aware treatment guidance — empowering farmers with trusted, region-specific agronomic intelligence.**

---

## 📘 Executive Summary

**Kisan-Drishti** is an AI-driven agricultural assistant that diagnoses plant leaf diseases from images and immediately initiates a guided, multilingual conversation to deliver **weather- and location-aware treatment advice**.  
The recommendations are grounded in a **curated, government-verified knowledge base**, with **community alerts** triggered when nearby outbreaks are detected.

---

## 🚨 Problem Statement

Farmers often face:
- Delayed diagnosis of plant diseases.  
- Limited access to reliable agronomic experts.  
- Overuse or misuse of pesticides.  
- Lack of localized and timely treatment recommendations.

These challenges result in **avoidable yield loss** and **unsustainable farming practices**.

---

## 💡 Solution Overview

- **🖼️ Image-to-Chat Pipeline:**  
  One-tap user action triggers automatic image preprocessing, multilayer classification (leaf presence, crop type, disease), and launches an interactive chat seeded with disease predictions and confidence scores.

- **📍 Localized Advisories & Alerts:**  
  Recommendations incorporate IPM (Integrated Pest Management) principles, regional weather, and location context.  
  Confirmed detections trigger preventive community alerts.

- **🌐 Multilingual & Offline-First:**  
  On-device inference using TFLite / ONNX ensures offline use, while cloud RAG (Retrieval-Augmented Generation) enhances insights when online.

---

## 🧭 User Journey

1. **📸 Capture:**  
   The app guides the user with an on-screen leaf outline; once aligned, capture happens automatically.

2. **⚡ Instant Triage:**  
   The pipeline runs multiple classifiers (leaf/not-leaf → crop ID → disease detection).  
   A chat message displays the disease name, confidence, severity, and first-step actions.

3. **💬 Ongoing Chat:**  
   Farmers interact with an AI chatbot to get **verified treatments**, **dosages**, **intervals**, and **non-chemical IPM advice**.

4. **🚨 Community Alert:**  
   Outbreak clusters generate anonymized alerts for nearby farmers, suggesting preventive actions.

---

## 🏗️ System Architecture

### 🪄 Mobile Client
- Camera guidance and framing assistance.  
- On-device preprocessing (resize, normalize, crop).  
- Multilingual UI with regional translation packs.  
- Offline inference via **TFLite / ONNX Runtime**.

### 🧠 Inference Pipeline
| Model | Function |
|--------|-----------|
| **Model 1** | Leaf vs Non-leaf classifier |
| **Model 2** | Crop type classifier (e.g., grape, tomato, potato, chilli, cucumber) |
| **Model 3** | Disease classifier with calibrated confidence & abstention logic |

### 📚 RAG Advisory Engine
- **Retrieval:** Vector search over curated government & FAO datasets.  
- **Generation:** LLM generates structured, safety-verified responses.  
- **Context:** Weather, geolocation, crop calendar enrichment for precise, localized guidance.

### 📡 Alert Service
Spatial clustering detects disease hotspots and issues regional alerts with preventive checklists.

### ⚙️ Admin Tools
Content pipelines, human validation dashboards, and monitoring tools for model performance and drift.

---

## 🧩 Data & Knowledge Strategy

- **Curated Knowledge Base:**  
  Integrates FAO IPM, ICAR advisories, SAU documents, and verified pesticide labels.

- **Regional Grounding:**  
  Begins with one pilot region, collecting verified farmer data and agronomic Q&A, then scales region-by-region.

- **Partnerships:**  
  Collaborate with farmer unions, agri colleges, government departments, and crop companies for data collection.

---

## 🧠 Model Design & Training

- Standardized preprocessing (resize, blur detection, normalization).  
- Modular model structure (leaf → crop → disease).  
- Confidence calibration to avoid false positives.  
- On-device optimization via **quantization, pruning, and distillation**.  
- Continuous retraining using user feedback and expert validation.

---

## 🧾 Advisory Policy & Safety

- **IPM-First Templates:** Prioritize cultural, biological, and mechanical controls before chemical interventions.  
- **Regulatory Alignment:** Region-specific filtering ensures compliance with legal approvals and safety intervals.  
- **Escalation:** Low-confidence predictions trigger expert review or cautious advisory steps.

---

## 🌍 Localization & Multilingual UX

- Supports major Indian languages with domain-specific glossaries.  
- Integrates local weather data, crop calendars, and rainfall patterns.  
- Offers optional **voice input and output** for low-literacy users.

---

## 🔒 Privacy, Ethics & Compliance

- User consent and anonymized detections.  
- Transparent data governance and audit trails.  
- Human agronomist oversight for continuous validation.  
- Every advisory includes **citations and source references**.

---

## 🚨 Alerting & Outbreak Management

- **Cluster-Based Outbreak Detection** with scouting checklists.  
- **Community Feedback Loops** to validate detections and improve accuracy.  
- **Integration** with official pest control advisories for coordinated response.

---

## 🗓️ Phase Plan & Milestones

| Phase | Description |
|--------|--------------|
| **Phase 0** | Prototype with working models & chatbot; latency validation. |
| **Phase 1** | Regional pilot with local data, beta testing, and curated corpus. |
| **Phase 2** | Offline-first rollout with quantized models & live alerts. |
| **Phase 3** | Scaling across regions, adding crops, and institutional partnerships. |

---

## 📈 Metrics & Evaluation

- **ML Metrics:** Accuracy, F1, calibration error, abstention rate, on-device latency.  
- **Advisory Metrics:** Retrieval precision, safety compliance, user satisfaction.  
- **Impact Metrics:** Reduced pesticide misuse, faster intervention, outbreak lead-time improvements.

---

## 🤝 Go-to-Market & Partnerships

- Regional-first rollout with local champions, NGOs, and KVKs.  
- Collaborations with **SAUs, ICAR, and agronomy experts** for content governance.  
- Community incentives and dashboards for unions to track trends.

---

## 🧰 Technology Stack Recommendations

| Layer | Technologies |
|--------|---------------|
| **Web** & **Mobile** | Next Js &  React Native, MediaPipe, TFLite / ONNX |
| **Backend** | Python (FastAPI/Flask), Vector DB, Pub/Sub alerts |
| **MLOps** | Data versioning, model CI/CD, expert review, drift monitoring |

---

## 🧩 Regulatory & Safety Alignment

- Fully adheres to **FAO IPM principles**.  
- Ensures transparent citations and safety metadata.  
- Embeds official eradication guidelines for pest outbreaks.

---

## ⚠️ Risks & Mitigations

| Risk | Mitigation |
|------|-------------|
| Misdiagnosis | Confidence calibration, abstention logic, expert fallback |
| Harmful recommendations | RAG grounding, regulation filters, IPM-first templates |
| Regional data scarcity | Targeted data collection, transfer & active learning |

---

## 🗺️ Roadmap Deliverables

| Version | Key Features |
|----------|---------------|
| **MVP** | On-device triage, multilingual chat, pilot alerts |
| **V1.0** | Full RAG with citations, weather data, dosage safety |
| **V2.0** | Voice UX, more crops, region scaling, local integrations |

---

## 🧑‍🌾 Team Innov8rs
**Developed for Innovation 2K25 College of Engineering Phaltan 2025**  
💡 *Empowering every farmer with AI-driven crop intelligence.*

- 👨‍💻 Omkar Chavan  
- 👩‍💻 Advait Ithape
- 👩‍💻 Shweta Talekar
- 👩‍💻 Kiran Ingale

---

## Project Screenshot
<img width="1918" height="866" alt="kisan-Drishti" src="https://github.com/user-attachments/assets/ce21b55f-4467-45e4-9803-0bd89f9fa690" />
<img width="1917" height="858" alt="kd2" src="https://github.com/user-attachments/assets/1b21a865-c205-4f53-bc4f-be9d04d1ab3e" />
<img width="1902" height="865" alt="kd3" src="https://github.com/user-attachments/assets/48034b81-71db-4d34-b375-ca0d705b40a0" />
<img width="1896" height="857" alt="kd4" src="https://github.com/user-attachments/assets/ecd47805-3d0a-4c87-8589-3d3644e5b460" />

## 📜 License
This project is licensed under the **MIT License**.

---

### ⭐ If you find this project helpful, don’t forget to give it a **star** on GitHub!
