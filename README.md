# ethanrange.com

Personal website, built with [Hugo](https://gohugo.io/) and deployed by Cloudflare Pages.
The theme lives in this repo (`layouts/` and `static/assets/css/site.css`): there is no external theme to install or update.

## Editing

Every unfinished piece of text says `PLACEHOLDER` and is highlighted in yellow on the page. To list them all:

```sh
grep -rn PLACEHOLDER content hugo.toml
```

| To change | Edit |
|---|---|
| Job title, employer, city, email, default description | `hugo.toml` → `[params]` |
| Profile links (GitHub, LinkedIn, Scholar, ORCID, dblp…) | `hugo.toml` → `[[params.links]]` |
| Navigation | `hugo.toml` → `[menus]` |
| Home page title/description, bio, interests, timeline (jobs, degrees, papers, talks) | `content/_index.md` (the bio is the Markdown under the front matter) |
| A publication | `content/publications/<name>.md` (one file each; copy one to add another) |
| A project card | `content/projects/<name>.md` (one file each; `draft: true` hides it, `weight` sets the order) |
| Contact page text | `content/contact/_index.md` |
| Page titles/descriptions for Publications, Projects, Contact | `seoTitle` and `description` in each section's `_index.md` |
| Profile picture | replace `static/images/profile.png` (and update `imageWidth`/`imageHeight`/`imageAlt` in `hugo.toml`) |
| Styling | `static/assets/css/site.css` |

The structured data (schema.org `Person` on the home page and `ScholarlyArticle` on Publications) is generated from these same fields. Anything still marked `PLACEHOLDER` is left out of it.

Files in `static/` are served as-is at the same path, so `static/assets/cv.pdf` is `https://ethanrange.com/assets/cv.pdf`.

## Preview locally

```sh
brew install hugo      # once
hugo server            # http://localhost:1313, reloads on save
hugo server -D         # also shows projects marked draft: true
```

## Build and deploy

Cloudflare Pages runs the build on every push. Its project settings need to be:

| Setting | Value |
|---|---|
| Framework preset | Hugo |
| Build command | `hugo --gc --minify` |
| Build output directory | `public` |
| Environment variable | `HUGO_VERSION` = `0.171.2` (the site needs at least 0.158.0) |

Pushing to `main` deploys to ethanrange.com. Any other branch gets a preview at `https://<branch>.personal-website-ebn.pages.dev`.
