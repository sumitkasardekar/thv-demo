# Putting the sample-websites site live on demo.theharsmitventures.com (Vercel)

The project is ready for Vercel. Vercel builds the site and runs the quote-form email function in `api/quote.js`. Your domain's DNS stays in Cloudflare.

## Option A: from your computer (about 5 minutes)

1. Install Node.js 18 or newer.
2. Unzip `thv-demo-site.zip`.
3. In a terminal, run these commands inside the unzipped `thv-demo` folder:

```bash
npx vercel login
```

```bash
npx vercel link
```

When it asks, choose **your THV team** and **create a new project** named `thv-demo`.

```bash
npx vercel deploy --prod
```

## Option B: through GitHub

1. Put the unzipped `thv-demo` folder in a new private GitHub repository.
2. In Vercel, go to Add New → Project and import that repository.
3. You don't need to change any settings: `vercel.json` already sets the build command (`node src/build.js`) and the output folder (`dist`).

## Environment variables

Go to Vercel → thv-demo project → Settings → Environment Variables and add these for **Production**:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | Your Resend API key. Paste it only here, never in code or chat. |
| `QUOTE_TO` | `support@theharsmitventures.com` (separate several addresses with commas) |
| `QUOTE_FROM` | `THV Website <quotes@theharsmitventures.com>`. This must be on a domain verified in Resend. |
| `ALLOWED_ORIGIN` | `https://demo.theharsmitventures.com` |

Then redeploy, either from Deployments → ⋯ → Redeploy or with `npx vercel deploy --prod`. Variables only take effect after a redeploy.

## Connect the domain

1. In Vercel, go to thv-demo → Settings → Domains → Add and enter `demo.theharsmitventures.com`.
2. In Cloudflare, go to theharsmitventures.com → DNS → Add record:

   | Field | Value |
   |---|---|
   | Type | `CNAME` |
   | Name | `demo` |
   | Target | the value Vercel shows, usually `cname.vercel-dns.com` |
   | Proxy status | **DNS only** (grey cloud) |

   With the orange cloud on, Vercel can't issue the security certificate.
3. Wait a few minutes until Vercel shows the domain as **Valid**.

## Before you announce it

1. Fill in the `legal` block in `src/data.js`: business type, registered address, GSTIN and Grievance Officer name. Then redeploy.
2. Submit the quote form once. You should get one email, the request, at `QUOTE_TO`. The form never emails the address typed into it (that was removed so nobody can use the form to send THV-branded email to others). An old `SEND_COPY` setting is ignored and can be left or removed.
3. Add a "See sample websites" button on the main THV website's Website page, linking to https://demo.theharsmitventures.com.

## Changing content later

- Industries are in `src/industries/<name>.js`.
- Levels and the industry list are in `src/data.js`.
- Legal text is in `src/legal.js`.

After any change, run `node src/validate.js` and redeploy.

## Since December 2026: two outputs
`node src/build.js` now writes two folders:
- `dist`: this Vercel project (demo.theharsmitventures.com). Only the sample websites and the CRM, app, WhatsApp and dashboard demos. Old addresses of the selling pages answer 308 to www (see `vercel.json`).
- `dist-www/websites`: copy it into the main website repo as `public/websites` (served at www.theharsmitventures.com/websites). See HANDOVER.md section 10 in that repo.
The quote form on www sends to this project's `/api/quote`, which allows www.theharsmitventures.com by CORS.
