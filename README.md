# Portfolio

A Windows Vista / "modern retro" portfolio site: one browser-style window with
**Profile**, **Portfolio** and **Contact** tabs. Plain HTML, CSS and JavaScript,
with no build step.

## Run it

Open `index.html`, or serve the folder (YouTube embeds need this):

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## Edit it

All content is in [`config.js`](config.js).

- **Profile picture:** add an image to `assets/` and set `profile.picture`.
- **Stat board:** edit `profile.stats`.
- **Portfolio cards:** add an object to the `portfolio` array:

```js
{
  title: "My project",
  description: "What it is.",
  media: "assets/shot.png",   // image, .mp4/.webm, or YouTube link
  tags: ["Roblox", "Blender"],
  link: "https://example.com",
},
```

- **Contact:** edit `contact.methods`.

## Discord webhook

The contact form posts to `contact.webhookUrl`. The URL is visible to anyone who
can see the site or its code, so use a throwaway webhook. The cooldown and bot
trap only deter casual spam. If the webhook is abused, delete it in Discord and
paste in a new one.

## Publish it

GitHub Pages: repository **Settings → Pages → Deploy from a branch → main / root**.
On a free GitHub plan the repository must be public.
