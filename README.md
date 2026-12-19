# Player recruiting site template

One page, one content file. Every player's site is a copy of this folder with a different `content/player.json` and photos.

```
index.html            the design (you rarely touch this)
build.js              fills in link-preview tags from player.json on each deploy
content/player.json   ALL the player's info: name, stats, videos, schedule, bio, coaches…
images/               photos (hero portrait, gallery, team logo, share image)
.pages.yml            turns player.json into a simple web form (Pages CMS)
```

Sections with no content hide themselves (no stats? the Stats tab disappears). Past games drop off the schedule automatically.

---

## One-time setup (about 30 minutes, once for you as the "agency")

1. **GitHub account** (free): github.com. Create a repo, upload these files, then in the repo's **Settings → General** tick **Template repository**.
2. **Cloudflare account** (free): dash.cloudflare.com. This is where both domains and hosting live.

## New player (about 15 minutes each)

1. **Copy the template:** on GitHub, open the template repo → **Use this template → Create a new repository** (name it e.g. `jordanreyes-site`). Make it **private** if you like; it still works.
2. **Domain — Option A, a subdomain of s-45.ca (recommended, free):** skip buying anything.
   - In the Pages project (step 3) → **Custom domains → Set up a domain** → type `jordanreyes.s-45.ca` and continue. Do this FIRST, or the address shows a 522 error.
   - Then log in wherever s-45.ca's DNS is managed (the registrar where you bought it, or wherever you added systeme.io's records) and add ONE record: **Type** CNAME, **Name** `jordanreyes`, **Target** `jordanreyes-site.pages.dev`. Leave the systeme.io records for `www` alone; the main site is not affected.
   - If HTTPS for the subdomain stays "pending", check for CAA records on `s-45.ca`. If they only allow `amazon.com` (from the systeme.io setup), add two more CAA records: `0 issue "letsencrypt.org"` and `0 issue "pki.goog"`.

   **Domain — Option B, the player's own .com:** Cloudflare dashboard → **Domain Registration → Register Domains** → search `firstnamelastname.com` → buy (around US$10.50/yr, same price at renewal; WHOIS privacy included).
   - Name taken? Try `firstnamelastname31.com`, `firstnamelastnamehockey.com`, or `.ca`.
3. **Host it:** Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** → choose the new repo.
   - Framework preset: **None**. Build command: `node build.js`. Build output directory: *(leave empty)*.
   - You get a free address like `jordanreyes-site.pages.dev` immediately.
4. **Attach the domain:** in the Pages project → **Custom domains → Set up a domain** → type the domain (add both `name.com` and `www.name.com`). Because the domain is on Cloudflare, DNS and HTTPS are automatic.
5. **Fill in the content:** go to **app.pagescms.org**, sign in with GitHub, pick the repo. You'll see a form with every section. Upload photos, paste YouTube links, type stats, hit **Save**. The site updates about a minute later.
6. **Link previews are automatic.** In the form's first section, fill in **Site address** (e.g. `https://jordanreyes.s-45.ca`). On every save, `build.js` writes the player's name, team and photo into the page so texted or posted links show the right player. Use a JPEG hero photo, or add a 1200×630 JPEG as **Link preview picture**. SVG pictures don't show in previews.

## Giving the family edit access

In the GitHub repo → **Settings → Collaborators → Add people** → the parent's GitHub username. They can then log in to app.pagescms.org and edit only their own player. No code, no files, works on a phone.

## Tips

- **Videos:** upload to YouTube as **Unlisted**, paste the link. Hosting video yourself is slow and costly; YouTube is free and plays well on coaches' phones.
- **Photos:** JPEG, about 1600px on the long side, under 500 KB. The hero photo should be a tall portrait with the face in the top third.
- **Contact form:** leave `formEndpoint` blank and the button opens the visitor's email app. For a real form that lands in your inbox, make a free form at formspree.io and paste its URL into `formEndpoint`.
- **Colours:** the default is Au sud du 45e navy `#0D1B2A` and gold `#C9993A`, matching s-45.ca. Keep it for a consistent S-45 look, or change `accentColor` to the player's team colour.
- **Privacy for minors:** publish a parent email, not the player's phone, home address or school schedule. Only list a coach's email or phone with their permission.
- **Typos break the page:** if you edit `player.json` by hand and the page says "Couldn't load", paste the file into jsonlint.com to find the missing comma. The Pages CMS form avoids this.

## Running costs per player

| Item | Cost |
|---|---|
| Domain | Free on a s-45.ca subdomain, or ~US$10.50 / year for the player's own .com |
| Hosting (Cloudflare Pages) | Free |
| Editor (Pages CMS hosted) | Free |
| Video (YouTube unlisted) | Free |
| Contact form (Formspree free tier) or email link | Free |
