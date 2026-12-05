# Swayamprakash Patro: Portfolio

Plain HTML, CSS and JavaScript. No build step, no framework, no npm. Everything the page loads comes from this folder.

## Run it
- Local server: run `python3 -m http.server 8000` in this folder, open http://localhost:8000
- Publish: copy the **contents** of this folder into your GitHub Pages repo (`swayamprakashpatro.github.io/Portfolio`), commit and push. `index.html` must sit at the repo root.

## How the code is divided
| Kind | Where | Rule |
|---|---|---|
| Structure and text | `index.html` | Only markup. No `<style>`, no `style=""`, no inline script. |
| Looks | `css/` | Every colour, size, spacing and animation lives here. |
| Behaviour | `js/` | Scripts never carry styling; they switch CSS classes or set CSS variables. |
| Your content | `js/content/` | Projects, papers, skills, certificates, typed titles. |

Every file starts with a banner saying what it controls and a **MODIFY** line saying what you can change. In `index.html`, comments use three words:
- **MODIFY**: change the text, link or number right there.
- **COPY**: duplicate the block to add one more; delete a block to remove one.
- **KEEP**: leave alone; scripts or styles look for it.

## Folder map
```
index.html                       The page (hero, about, experience, education, research, skills, contact)
css/                             Numbered in load order (13-responsive-phone.css must stay last)
  01-fonts.css                   Self-hosted font files
  02-theme-and-base.css          Colours (light + dark), fonts, page width, scrollbar hiding
  03-navigation.css              Floating nav pill
  04-buttons-and-small-components.css   Buttons, tags, status pills
  05-stat-tiles.css              Number tiles
  06-hero.css                    Headline, buttons row, photo + orbit
  07-section-layout.css          Headings and layout shared by all sections
  08-about-experience-education.css     About card, tenure bar, timelines
  09-projects.css                Project carousel + illustration colours
  10-research.css                Paper cards
  11-skills-and-certifications.css      The two scrolling lists
  12-contact-and-footer.css      Contact card, footer
  13-responsive-phone.css        Small-screen overrides
js/
  core/                          theme-init.js, dom-and-theme.js, icon-library.js, template-helpers.js
  content/                       YOUR CONTENT: typed-roles.js, projects.js, papers.js, skills-and-certs.js
  art/                           project-previews.js, paper-previews.js (the little illustrations)
  layout/                        headings-and-pips.js, nav.js
  hero/                          typed-role.js, orbit.js, network-sphere.js, marquee.js
  sections/                      about-tabs.js, projects-carousel.js, research-papers.js, skills-loops.js, contact.js
  effects/                       scroll-animations.js
assets/
  images/profile.jpg             Your photo (square, ~520px)
  icons/                         Favicon set: favicon.svg, favicon.ico, favicon-32.png, apple-touch-icon.png, icon-192/512.png, site.webmanifest
  fonts/  vendor/                Self-hosted fonts; Three.js r128, GSAP 3.12.5 + ScrollTrigger
  resume/                        Swayamprakash_Patro_Resume.pdf
  papers/                        Put paper PDFs here
```

## Common edits
| I want to... | Do this |
|---|---|
| Add / remove a **project** | `js/content/projects.js`: copy or delete an object. The carousel adapts to any number (including one). |
| Add / remove a **paper** | `js/content/papers.js`. Put the PDF in `assets/papers/` and set `pdf:` to enable Download. |
| Add / remove a **skill or certificate** | `js/content/skills-and-certs.js`. Short lists sit still; long lists scroll and loop. |
| Change the **typed job titles** | `js/content/typed-roles.js` |
| Add / remove a **nav link** | `index.html`, the `<ul id="links">` block: copy a `<li>`, `href` = the section id. The nav grows on desktop. |
| Add / remove an **orbiting icon** | `index.html`, `<span class="orb">` items in the hero. Spacing is automatic. Icon names: `js/core/icon-library.js` |
| Add / remove a **hero button** | `index.html`, inside `<div class="cta">`. Buttons wrap by themselves. Add class `end` to a button to push it and the ones after it to the far right. |
| Add / remove a **stat tile** | `index.html`, `<div class="xstats">` (Experience) or the About bento. Tiles re-flow. |
| Add a **job or school** | Copy an `<article class="tl-item item">` in `#tl1` (experience) or `#tl2` (education). |
| Add a **role to the tenure bar** | `index.html`, `#tenure`: copy an `<i data-months="N">`. Width is proportional to N; month numbers are generated. |
| Add an **icon** to the library | `js/core/icon-library.js` (same format as the others) |
| Change **colours** | `--c1` to `--c6` and the theme variables at the top of `css/02-theme-and-base.css` |
| Change photo size / sphere / orbit radius | `--me`, `--net`, `--orr` at the top of `.orbit` in `css/06-hero.css` |
| Replace the **photo / résumé** | Overwrite `assets/images/profile.jpg` / `assets/resume/Swayamprakash_Patro_Resume.pdf` (keep the names) |
| Replace the **favicon** | Overwrite the files in `assets/icons/` (keep the names) |

## Scrollbars
No scrollbar is shown anywhere: the page, carousels and lists still scroll with wheel, touch and keys. The rule is the block commented "No visible scrollbars" in `css/02-theme-and-base.css` (delete it to bring them back). The thin progress line on the nav and the carousel position line are also hidden; each has a `display: none` marked with a MODIFY comment (`css/03-navigation.css`, `css/09-projects.css`).

## Icons in the HTML
Write `<i data-icon="python"></i>`. At load, the script swaps it for the SVG. Brand logos have plain names (`python`, `docker`, `github`, `js` ...); interface icons start with `u_` (`u_cloud`, `u_database`, `u_mail` ...).

## Still to fill in (shown as placeholder pills until you do)
- Certificate providers (`prov` in `js/content/skills-and-certs.js`)
- Live site for FIRElytics and the Fraud Detection project; repo links for Deepfake and Fraud Detection (`js/content/projects.js`)
- Paper PDFs and the IEEE link (`js/content/papers.js`)
- Medical-imaging paper abstract (`js/content/papers.js`)

## Security notes
- `index.html` has a Content-Security-Policy that allows only this site's own files and **no inline styles**. If you add an external script, font, analytics or API, add its origin to that `<meta http-equiv="Content-Security-Policy">` tag. Never add `style="..."` attributes; put the rule in `css/`.
- Links built from data pass through `safeUrl()` and text through `esc()`. Keep using them in new templates.
- External links use `rel="noopener"`. No cookies, trackers or network calls.

## Credits and licences
Three.js (MIT), GSAP (GreenSock standard licence), Bricolage Grotesque and IBM Plex (SIL OFL), brand logos via Simple Icons (CC0).
