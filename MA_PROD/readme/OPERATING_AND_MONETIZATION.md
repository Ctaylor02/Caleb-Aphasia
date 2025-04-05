
# 💰 Operating Costs & Monetization Strategy – myAphasia

---

## ⚙️ Project Type

- **Current Scope**: Browser-based web app, using phi-4 via Ollama on local machine
- **Future Scope**: Hosted AI model with concurrent access for 100s–1000s of users

---

## 🔥 AI Hosting Options

### Option 1: 🔌 Hosted AI API (e.g. OpenAI, Groq, Together.ai)
| Feature | Value |
|--------|-------|
| Cost per prompt | $0.002 – $0.01 |
| Average user prompts/month | **~150** |
| Cost per user | $0.30 – $1.50/month |
| 1,000 users = 150,000 calls | $300 – $1,500/month |
| Pros | Scales instantly, minimal ops, low latency |
| Cons | Monthly fees scale with use, vendor lock-in, less control |

---

### Option 2: 🧠 Self-Hosted AI Node (phi4 via Ollama or similar)
| Feature | Estimate |
|---------|----------|
| Cloud GPU (T4 or A10 instance) | $300 – $400/month |
| Load balancing / autoscaling | $50 – $150/month |
| Storage / logging / uptime monitoring | $10 – $50/month |
| Total infra for 1,000 active users/month | **$400 – $600/month** |
| Pros | Fully owned, custom model options, no per-prompt fee |
| Cons | DevOps required, GPU concurrency bottleneck, harder to scale without queues |

> ⚠️ Even with optimizations, **AI inference does not scale linearly** — 1,000 users generating 150 prompts/month each = **150,000 prompts/month**, which requires serious infra.

---

## 📉 Prompt Usage Model

**Typical user behavior**:
- Uses app **~2x per week**
- Each session includes:
  - 1 prompt for training profile (if needed)
  - 1 category + 1 subcategory prompt
  - 1 final prompt
  - ~2 regenerations per flow
  - ~3 aphasia prompt phases per session
- **Total: ~18 API calls per session**
- **Example per month**: `2 sessions × 4 weeks × 3 aphasia prompts x 6 AI prompts = 144 prompts/month`
- With retry and re-prompt behavior → **average = 150 prompts/user/month**

---

## ❌ What Won’t Work (Yet)

### ❌ Local Model on Mobile or Tablet

- `phi4` and similar models are too large (~2–4GB) for mobile inference
- Mobile CPUs/GPUs can't handle transformer inference with acceptable latency
- No browser-based solution exists for this level of LLM on-device

---

## 💸 Cost Breakdown by User Base

> All estimates assume **150 prompts/user/month**

| Users | Prompt Volume | API Cost (at $0.005 avg) | Self-Hosted Estimate |
|-------|---------------|--------------------------|-----------------------|
| 10    | 1,500         | $7.50                    | ~$300 (flat)         |
| 100   | 15,000        | $75                      | ~$300–400            |
| 1,000 | 150,000       | $750                     | $400–600             |
| 10,000| 1.5 million   | $7,500                   | $2,000+              |

> At scale, **self-hosting becomes cheaper per unit**, but only if you can manage latency, concurrency, and maintenance.

---

## 💡 Monetization Strategy

### Strategy 1: **Freemium SaaS**
| Tier | Features | Price |
|------|----------|-------|
| Free | Local-only usage, single user | $0 |
| Pro | Cloud AI, history, saved profile | $12–$15/month |
| Clinic | Admin dashboard, reporting, priority queue | $99–$249/month

---

### Strategy 2: **Institutional Licensing**
- Custom deployments for hospitals, clinics
- $1,000+/year depending on features and patient volume
- Add HIPAA/GDPR compliance & offline deploys

---

## 🧠 Notes for Scaling

- Self-hosting makes sense above **500 users/month**
- API is more agile at small scale, ideal for beta/pilot
- GPU concurrency is the bottleneck → queue, batch, or fallback to slower tier

---

## ✅ Summary

| Scenario | Monthly Cost |
|----------|---------------|--------------------------|
| Solo use (offline) | ~$0 |
| 100 users | $75 (API) or $300+ (GPU) |
| 1,000 users | $750 (API) or $500 (GPU) |
| 10,000 users | $7,500 (API) or $2,000+ (GPU) |
