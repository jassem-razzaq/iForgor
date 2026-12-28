# iForgor

Forgot which password you made up for a site? iForgor shows that site's password rules and checks your guess against them, because remembering the rules often brings the password back.

- **Checker** (`index.html`): pick one of 22 sites, type your guess, and see which requirements it meets. A separate warning flags common or leaked passwords.
- **All requirements** (`requirements.html`): every site's rules in one searchable list, no typing needed. Link to one site with `requirements.html#steam`.
- **Practice logins** (`logins/`): look-alike sign-in pages for each site, with the iForgor logo swapped in. They check your guess against that site's rules and send nothing.

## Privacy

- Everything runs in the browser. There is no server, no account and no analytics.
- The leak check uses the [Have I Been Pwned](https://haveibeenpwned.com/Passwords) range API. Only the first 5 characters of the guess's SHA-1 hash are sent, never the password, and matching happens in the browser. It runs once you press Enter or leave the field, never while you type, because a lookup for every partial value would let someone chain the hash prefixes back to the password.
- The common-password list (`assets/common-passwords.js`) ships with the site and is checked locally.
- The practice pages carry `noindex`, turn off password-manager generation and spellcheck on the password field, and make no network requests.

## Run it locally

Open `index.html` in a browser, or serve the folder, for example with `npx serve .`.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository with `main` as the default branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/pages.yml`, which publishes `index.html`, `requirements.html`, `404.html`, `logins/` and `assets/` (without the mascot drafts), after stripping code that only the claude.ai preview uses.

The site will be at `https://<your-username>.github.io/<repo-name>/`.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The checker and the practice login gallery |
| `requirements.html` | Every site's requirements in one searchable list |
| `assets/rules.js` | The site list and rule engine, shared by both pages |
| `assets/site.css` | Shared colors, type, header and footer |
| `logins/*.html` | One look-alike sign-in page per site (Riot has a web and a client version) |
| `assets/goldie.svg`, `assets/favicon.svg` | Goldie, the pixel goldfish mascot |
| `assets/riot-splash.svg` | Original goldfish key art for the Riot pages |
| `assets/common-passwords.js` | Common passwords used by the checker and some login pages |
| `assets/mascots/`, `mascots.html` | Mascot drafts (not deployed) |
| `404.html` | Not-found page |

## Notes

- Sites change their password rules without notice. Rules here come from each site's help pages where available, and from other sources otherwise.
- The login pages are parodies for practice. iForgor is not affiliated with any of the companies shown.
- The common-password list is the 10,000 most common passwords from [SecLists](https://github.com/danielmiessler/SecLists) by Daniel Miessler (MIT License), filtered to 6 or more characters.
