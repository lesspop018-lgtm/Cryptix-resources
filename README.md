# Cryptix Society — Resources

A small, self-hosted reference site for society members. Built from the
society's original resource document, with the rest of the fields
(web security, reverse engineering, networking, OSINT, CTF
platforms, advanced YouTube channels...) added as a starting point for
the group to review.

No build step, no framework, no backend. It's three files:

```
index.html        the page shell
css/styles.css     styling
js/data.js         every category, resource, and project — edit this one
js/app.js          renders data.js into the page, handles search
```

## Hosting it

Any static file host works, since there's nothing to build or run.
Pick whichever is easiest for the society to keep updating:

- **GitHub Pages** (free, and pairs well with members submitting resources
  as pull requests): push this folder to a repo, then in the repo's
  Settings → Pages, set the source to your main branch.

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
  suggested starting point. The nav, counts, and search
  index are all generated from this file automatically.

## Adding a new category

Add an entry to the `CATEGORIES` array at the top of `js/data.js` with a
`slug`, `name`, and one-line `blurb`. It'll show up in the sidebar and
get its own section automatically. Give at least one resource that same
`slug` in its `categories` array, or the section will render empty.

## The "Society projects & progress" section

This mirrors the doc's "add your own projects" section. There's no
submission form it's just an array (`PROJECTS` in `js/data.js`) that
starts empty.
