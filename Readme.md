<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=rect&color=0d0d1a&height=180&section=header&text=MR%20APIメKEY&fontSize=55&fontColor=ffffff&animation=fadeIn&fontAlignY=45&desc=Public%20API%20Directory%20%7C%20Open%20JSON%20API&descAlignY=70&descSize=17" width="100%" />
</p>

<p align="center">
  <a href="https://mrapikey.vercel.app/api">
    <img src="https://img.shields.io/badge/BASE%20URL-7C3AED?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
  <a href="https://mrperfect.in">
    <img src="https://img.shields.io/badge/MR%20PERFECT-0d0d1a?style=for-the-badge&logo=googlechrome&logoColor=white" />
  </a>
  <a href="https://github.com/mrperfectguidesofficial/api_key">
    <img src="https://img.shields.io/badge/GitHub-24292F?style=for-the-badge&logo=github&logoColor=white" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white" />
  <img src="https://img.shields.io/badge/CORS-16A34A?style=for-the-badge" />
  <img src="https://img.shields.io/badge/No%20Auth%20Required-0891B2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Free%20Forever-EA580C?style=for-the-badge" />
</p>

---

MR API-Key is an open, free JSON API that hosts a curated directory of developer APIs organized by category. Anyone can fetch the data directly from the browser, from a backend server, or from any programming language — no API key or signup required to read the directory.

It is built as a serverless endpoint and deployed on Vercel. Every request returns fresh, cache-free JSON with CORS enabled for all origins.

---
<p align="center">
  <b>WHAT IT PROVIDES</b>
</p>

- **Open JSON Directory:** A single, unified list of APIs grouped by category, accessible with one HTTP call.
- **Category Routing:** Fetch the entire directory at once or a specific category with a simple URL pattern.
- **No Authentication:** Completely open for reading — no keys, no tokens, no signup.
- **CORS Enabled:** Works directly from any frontend application in any browser.
- **Status Tagging:** Every API is tagged as `public` or `private` so clients can filter instantly.
- **Direct Links:** Each entry includes endpoint URL, documentation link, rate limit, HTTPS and CORS flags.
- **Always Fresh:** Responses use `Cache-Control: no-store` so you always receive the latest data.
- **Serverless:** Runs on Vercel serverless functions with no database required.

---
<p align="center">
  <b>LIVE ENDPOINTS</b>
</p>

<p align="center">
  <a href="https://mrapikey.vercel.app/api">
    <img src="https://img.shields.io/badge/GET%20%2Fapi-All%20Categories-4F46E5?style=for-the-badge" />
  </a>
</p>

<p align="center">
  <a href="https://mrapikey.vercel.app/api=development">
    <img src="https://img.shields.io/badge/GET%20%2Fapi%3Ddevelopment-16A34A?style=for-the-badge" />
  </a>
  <a href="https://mrapikey.vercel.app/api=finance">
    <img src="https://img.shields.io/badge/GET%20%2Fapi%3Dfinance-EA580C?style=for-the-badge" />
  </a>
  <a href="https://mrapikey.vercel.app/api=location">
    <img src="https://img.shields.io/badge/GET%20%2Fapi%3Dlocation-0891B2?style=for-the-badge" />
  </a>
</p>

<p align="center">
  <a href="https://mrapikey.vercel.app/api=time">
    <img src="https://img.shields.io/badge/GET%20%2Fapi%3Dtime-DB2777?style=for-the-badge" />
  </a>
  <a href="https://mrapikey.vercel.app/api=weather">
    <img src="https://img.shields.io/badge/GET%20%2Fapi%3Dweather-7C3AED?style=for-the-badge" />
  </a>
</p>

---
<p align="center">
  <b>HOW TO USE</b>
</p>

**JavaScript / Fetch**

```javascript
const res = await fetch("https://mrapikey.vercel.app/api=weather");
const data = await res.json();

console.log("Category:", data.category);
console.log("Count:", data.count);

data.apis.forEach(api => {
  console.log(api.name, api.url, api.status);
});
```

Python

```python
import requests

res = requests.get("https://mrapikey.vercel.app/api")
data = res.json()

for cat in data["categories"]:
    print(cat["category"], cat["count"])
```

cURL

```bash
curl "https://mrapikey.vercel.app/api"
curl "https://mrapikey.vercel.app/api=weather"
```

---

<p align="center">
  <b>RESPONSE STRUCTURE</b>
</p>

Each API entry inside apis contains:

<p align="center">
  <img src="https://img.shields.io/badge/name-334155?style=flat-square" />
  <img src="https://img.shields.io/badge/status-334155?style=flat-square" />
  <img src="https://img.shields.io/badge/url-334155?style=flat-square" />
  <img src="https://img.shields.io/badge/description-334155?style=flat-square" />
  <img src="https://img.shields.io/badge/https-334155?style=flat-square" />
  <img src="https://img.shields.io/badge/cors-334155?style=flat-square" />
  <img src="https://img.shields.io/badge/rateLimit-334155?style=flat-square" />
  <img src="https://img.shields.io/badge/docs-334155?style=flat-square" />
</p>

---

<p align="center">
  <b>STATUS TYPES</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PUBLIC-No%20Key%20Required-16A34A?style=for-the-badge" />
  &nbsp;&nbsp;
  <img src="https://img.shields.io/badge/PRIVATE-Key%20or%20Auth%20Required-EA580C?style=for-the-badge" />
</p>

· PUBLIC: Can be called directly without any API key or signup. Fair-use limits may still apply.
· PRIVATE: Requires an API key, token, or OAuth authentication.

---

<p align="center">
  <b>TECH STACK</b>
</p>

Serverless Runtime & Hosting

<p align="left">
  <img src="https://skillicons.dev/icons?i=nodejs,vercel,github,git" />
</p>

Data & Formats

<p align="left">
  <img src="https://skillicons.dev/icons?i=js,json" />
  <img src="https://img.shields.io/badge/REST%20API-005571?style=for-the-badge&logo=fastapi&logoColor=white" height="48" style="border-radius: 8px; margin-left: 5px;" />
</p>

---

<p align="center">
  <b>ADD A NEW API</b>
</p>

Contributions are welcome. To add a new API to the directory:

1. Open the matching category folder (for example weather/).
2. Edit its JSON file, or create a new numbered file like 2.json.
3. Follow the required structure: category and apis at the top level.
4. Every object inside apis must include name, status, url, description, https, cors, rateLimit, and docs.
5. Validate the JSON syntax before committing.
6. Push to main. Vercel auto-deploys and the new API appears instantly.

To add a brand new category, create a new folder with a 1.json inside. It is detected automatically — no code changes required.

---

<p align="center">
  <b>SECURITY & POLICIES</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTTPS-Only-16A34A?style=for-the-badge" />
  <img src="https://img.shields.io/badge/CORS-Enabled-0891B2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/No%20Credentials%20Stored-DB2777?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Read%20Only-334155?style=for-the-badge" />
</p>

· This directory only stores metadata about APIs. It never stores, issues, or proxies API keys.
· It does not bypass CORS restrictions of external APIs.
· Always verify the official documentation and terms of service of each listed API before production use.

---

<p align="center">
  <img src="https://streak-stats.demolab.com?user=mrperfectguidesofficial&theme=tokyonight&hide_border=true" width="80%"/>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/mrperfectguidesofficial" title="LinkedIn" style="text-decoration: none; border: none;">
    <img src="https://img.icons8.com/ios-filled/50/ffffff/linkedin.png" alt="LinkedIn" width="22" height="22"
         style="width:22px;height:22px;padding:11px;border-radius:50%;background-color:#0A66C2;vertical-align:middle;border:none;" />
  </a>
  &nbsp;&nbsp;
  <a href="https://www.instagram.com/mrperfectguidesofficial" title="Instagram" style="text-decoration: none; border: none;">
    <img src="https://img.icons8.com/ios-filled/50/ffffff/instagram-new.png" alt="Instagram" width="22" height="22"
         style="width:22px;height:22px;padding:11px;border-radius:50%;background-color:#E4405F;vertical-align:middle;border:none;" />
  </a>
  &nbsp;&nbsp;
  <a href="https://x.com/mrperfectguides" title="X" style="text-decoration: none; border: none;">
    <img src="https://img.icons8.com/ios-filled/50/ffffff/twitterx.png" alt="X" width="22" height="22"
         style="width:22px;height:22px;padding:11px;border-radius:50%;background-color:#24292F;vertical-align:middle;border:none;" />
  </a>
</p>

<p align="center">
  <a href="mailto:mrperfectguide.in@gmail.com">
    <img src="https://img.shields.io/badge/mrperfectguide.in%40gmail.com-334155?style=flat-square&logo=gmail&logoColor=white" />
  </a>
</p>
