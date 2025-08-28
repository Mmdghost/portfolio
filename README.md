# Portfolio – Mohamed Matar Diop (Next.js + Tailwind)

Site portfolio complet, moderne et performant basé sur **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** et **Lucide Icons**.
Formulaire de contact prêt pour la production avec validation **Zod**, anti‑abus (rate-limit) et envoi via **Resend** (optionnel).

## 🚀 Démarrage

```bash
pnpm i   # ou npm i / yarn
pnpm dev # http://localhost:3000
```

## ⚙️ Variables d'environnement

Copiez `.env.example` en `.env.local` et remplissez si vous souhaitez l'envoi d'email via Resend :

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=matar2822@gmail.com
CONTACT_FROM_EMAIL=no-reply@matar.dev
```

> Sans `RESEND_API_KEY`, l'API logue simplement le message (utile en dev).

## 🛠️ Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 3
- Framer Motion, Lucide React
- Zod (validation)
- @vercel/analytics
- SEO: `metadata` + `/sitemap.xml` + `/robots.txt`

## 🧱 Structure

```
app/
  api/contact/route.ts    # API de contact (POST)
  sitemap.ts              # plan de site
  robots.ts               # robots
  layout.tsx              # layout & SEO
  page.tsx                # page principale
components/               # UI réutilisable
lib/                      # config, data, validateurs, rate-limit
public/                   # og-image, favicon
```

## 📦 Déploiement (Vercel)

1. Poussez sur GitHub/GitLab.
2. Importez le repo dans Vercel.
3. Ajoutez les variables d'env de `.env.example` dans **Settings → Environment Variables**.
4. Déployez 🎉

## ✨ Personnalisation

- Modifiez `lib/projects.ts` et `lib/skills.ts`.
- Remplacez les liens GitHub/LinkedIn dans `Navbar` et `ContactForm`.
- Ajustez le contenu (About, Blog) selon vos besoins.

## 🧪 QA & Performance

- Lighthouse 90+ par défaut (peut grimper à 95+ avec des images locales optimisées via `next/image`).
- Accessibilité : contrastes élevés, focus states Tailwind.
- Anti‑abus : rate-limit simple (préférez une solution Redis en prod).
```


## ✍️ Blog MDX via Contentlayer

- Les articles se trouvent dans `content/blog/*.mdx` (FR/EN via frontmatter `lang`).
- Le blog est accessible via `/{locale}/blog` (ex: `/fr/blog`).

Pour régénérer le contenu :
```bash
npm run gen   # ou inclus automatiquement par npm run build
```

## 🌓 Mode clair/sombre

- Géré par `next-themes` (bouton dans la navbar).

## 🌐 i18n FR/EN

- Routage localisé via segment `[locale]` + middleware redirige `/` -> `/fr`.
- Dictionnaires dans `lib/i18n.ts`.

## 🖼️ Images optimisées

- Remplacement par `next/image` (remotePatterns pour Unsplash dans `next.config.ts`).

## 🛡️ Anti‑spam (Captcha)

- Support **hCaptcha** ou **reCAPTCHA**. Ajoutez les clés dans `.env.local` (`HCAPTCHA_*` ou `RECAPTCHA_*`). 
- Dans `components/ContactForm.tsx`, branchez le widget et assignez `window.__captchaToken` avant l'envoi.

## 🗂️ CMS des données Portfolio

- **Par défaut**: Contentlayer alimente blog + projets (`content/projects/*.mdx`).
- **Option Sanity**: ajoutez `SANITY_PROJECT_ID`/`SANITY_DATASET` et adaptez `lib/sanity.ts` + vos composants pour consommer GROQ.


## 🔒 Captcha (reCAPTCHA v3 invisible)
- Mettre `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` et `RECAPTCHA_SECRET_KEY` dans `.env.local`.
- Le formulaire appelle automatiquement `grecaptcha.execute('contact')`.

## 🗃️ Sanity activé pour le Portfolio
- Si `SANITY_PROJECT_ID` est défini, les projets sont lus depuis Sanity (voir `lib/sanity.ts`, `lib/sanityQueries.ts`, `components/PortfolioSection.tsx`).
- Sinon, fallback sur Contentlayer (`content/projects/*`).



## 📰 Blog Sanity (optionnel)
- Si `SANITY_PROJECT_ID` est défini **et** que des posts existent, le blog utilisera Sanity automatiquement (`lib/sanityBlogQueries.ts`).
- Sinon, il lit les articles MDX via Contentlayer (`content/blog/*`).

Dépendances Sanity côté blog : `@portabletext/react` pour le rendu du corps en Portable Text.
