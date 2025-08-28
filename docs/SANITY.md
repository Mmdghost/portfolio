# Sanity — Activation rapide

1. Installer le CLI et init un studio dans un dossier à part (ou monorepo) :
```bash
npm i -g @sanity/cli
sanity init --create-project "matar-portfolio" --dataset production
```

2. Ajoute des schémas `project` et `post` (voir ci-dessous).

3. Récupère `projectId` et `dataset`, définis dans `.env.local`:
```
SANITY_PROJECT_ID=xxx
SANITY_DATASET=production
```

4. Dans ce projet Next.js, les projets du portfolio seront automatiquement lus depuis Sanity si `SANITY_PROJECT_ID` est présent. Sinon fallback Contentlayer.

## Schémas (exemples)
```js
// schemas/project.js
export default {
  name: 'project',
  type: 'document',
  title: 'Project',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'desc', type: 'text', title: 'Description' },
    { name: 'tech', type: 'array', of: [{ type: 'string' }], title: 'Tech' },
    { name: 'github', type: 'url', title: 'GitHub' },
    { name: 'demo', type: 'url', title: 'Demo' },
    { name: 'image', type: 'image', options: { hotspot: true }, title: 'Image' },
    { name: 'imageUrl', type: 'url', title: 'Image URL (optionnel)' },
    { name: 'lang', type: 'string', options: { list: ['fr', 'en'] }, initialValue: 'fr', title: 'Lang' }
  ]
}

// schemas/post.js
export default {
  name: 'post',
  type: 'document',
  title: 'Post',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'excerpt', type: 'text', title: 'Excerpt' },
    { name: 'date', type: 'datetime', title: 'Date' },
    { name: 'body', type: 'array', of: [{ type: 'block' }], title: 'Body' },
    { name: 'cover', type: 'image', options: { hotspot: true }, title: 'Cover' },
    { name: 'lang', type: 'string', options: { list: ['fr', 'en'] }, initialValue: 'fr', title: 'Lang' }
  ]
}
```
