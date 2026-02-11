# Mistr Mousse — Netlify Deployment Guide

## Project Structure
```
mistr-mousse/
├── index.html                      ← Main site
├── netlify.toml                    ← Build config + redirects
├── netlify/functions/
│   └── instagram.js                ← Serverless function for IG feed
└── SETUP.md                        ← This file
```

## Deploy to Netlify

1. Push this folder to a GitHub/GitLab repo
2. Connect the repo in [Netlify Dashboard](https://app.netlify.com)
3. Build settings are handled by `netlify.toml` — no config needed

---

## Form Setup (Email to mistrmousseconfections@gmail.com)

The contact form uses **Netlify Forms** (free tier: 100 submissions/month).

After your first deploy:
1. Go to **Netlify Dashboard → Forms** — you should see "contact" listed
2. Click **Form notifications → Add notification → Email notification**
3. Set the recipient to: `mistrmousseconfections@gmail.com`
4. (Optional) Customize the subject line

That's it — every form submission will email you directly.

---

## Instagram Gallery Setup

The gallery pulls from Instagram via the **Instagram Graph API**. Here's how to set it up:

### Step 1: Facebook Developer App
1. Go to [developers.facebook.com](https://developers.facebook.com)
2. Create a new app (type: "Business")
3. Add the **Instagram Graph API** product

### Step 2: Connect Instagram Account
1. Your Instagram account must be a **Business** or **Creator** account
2. Connect it to a Facebook Page
3. In the app dashboard, go to **Instagram Graph API → Generate Token**
4. Select your page and grant permissions
5. Copy the **User Access Token** and your **Instagram User ID**

### Step 3: Get a Long-Lived Token
Short-lived tokens expire in 1 hour. Exchange for a long-lived one (60 days):

```bash
curl "https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=YOUR_APP_SECRET&access_token=YOUR_SHORT_TOKEN"
```

### Step 4: Set Environment Variables in Netlify
1. Go to **Netlify Dashboard → Site Settings → Environment variables**
2. Add:
   - `INSTAGRAM_ACCESS_TOKEN` = your long-lived token
   - `INSTAGRAM_USER_ID` = your Instagram user ID

### Step 5: Token Refresh (Every 60 Days)
Long-lived tokens expire. To refresh:

```bash
curl "https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=YOUR_CURRENT_TOKEN"
```

You can automate this with a Netlify scheduled function later.

### Testing
After deploy, visit: `https://your-site.netlify.app/.netlify/functions/instagram`
You should see JSON with your recent posts.

---

## Fallback Behavior
- If the Instagram API isn't configured yet, the gallery shows a friendly fallback message with a link to your Instagram profile
- The form works independently of the gallery — both features are separate
