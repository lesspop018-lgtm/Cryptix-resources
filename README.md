# Cryptix Society — Resources

A small, self-hosted reference site for society members. Built from the
society's original resource document, with the rest of the fields
(web security, crypto, reverse engineering, networking, OSINT, CTF
platforms, advanced YouTube channels...) added as a starting point for
the group to review.

No build step, no framework, no backend. It's three files:

```
index.html        the page shell
css/styles.css     styling
js/data.js         every category, resource, and project — edit this one
js/app.js          renders data.js into the page, handles search
```

## Running it locally

Just open `index.html` in a browser — everything is plain HTML/CSS/JS
with no external dependencies (no CDN calls, no fonts to download), so
it works completely offline too.

## Hosting it for real

Any static file host works, since there's nothing to build or run.
Pick whichever is easiest for the society to keep updating:

- **GitHub Pages** (free, and pairs well with members submitting resources
  as pull requests): push this folder to a repo, then in the repo's
  Settings → Pages, set the source to your main branch.
- **Netlify / Vercel**: drag-and-drop the folder in their dashboard, or
  connect the GitHub repo for auto-deploys on every push.
- **Your own server**: this is just static files — serve the folder with
  nginx, Apache, Caddy, or even `python3 -m http.server` for something
  quick on the campus network.

## Adding or editing a resource

Open `js/data.js`. Each resource is one object in the `RESOURCES` array:

```js
{
  id: "some-unique-id",
  title: "Resource name",
  url: "https://example.com",
  description: "One sentence on what it is and why it's useful.",
  categories: ["ethical-hacking"],   // one or more category slugs
  type: "article",                   // video | article | tool | platform | course | channel
  level: "beginner",                 // beginner | intermediate | advanced
  status: "proposed"                 // "core" once the society has actually approved it
}
```

- A resource can belong to more than one category — e.g. a tool useful
  for both forensics and networking.
- `status: "proposed"` shows a small "Proposed" badge on the card, since
  most of what's in here beyond the society's original doc content is a
  suggested starting point, not yet formally reviewed by the group.
  Flip it to `"core"` once someone's actually vetted it.
- Nothing else in the code needs to change — the nav, counts, and search
  index are all generated from this file automatically.

## Adding a new category

Add an entry to the `CATEGORIES` array at the top of `js/data.js` with a
`slug`, `name`, and one-line `blurb`. It'll show up in the sidebar and
get its own section automatically. Give at least one resource that same
`slug` in its `categories` array, or the section will render empty.

## The "Society projects & progress" section

This mirrors the doc's "add your own projects" section. There's no
submission form — it's just an array (`PROJECTS` in `js/data.js`) that
starts empty. Two ways to grow it:

1. **Manual**: members open a pull request (or just edit the file) adding
   an object with `title`, `member`, `description`, `url`, and `status`.
2. **Self-serve**: if you want people to add their own without touching
   code, point them at a Google Form that dumps into a Sheet, then either
   publish that sheet as CSV and fetch it in `app.js`, or periodically
   copy entries into `PROJECTS` by hand. A lower-effort option: embed
   [giscus](https://giscus.app) (free GitHub Discussions comments widget)
   under this section instead — takes about five minutes to configure
   against your repo and needs no backend of its own.

## Notes on the content

- Everything under "Start here", the video links, and `exifdata.com` in
  forensics are pulled directly from the society's original document.
- Everything else is marked `"proposed"` and is a set of well-known, free,
  community-recommended resources for fields the original doc didn't
  cover yet — meant to be reviewed and approved (or removed) by the
  society, not treated as already-official.
