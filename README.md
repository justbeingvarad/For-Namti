# For Namti — birthday site

A cherry-red gift page for Namti turning 19 on 21 August.

## Preview on your computer

From this folder:

```bash
python -m http.server 5173
```

Then open `http://localhost:5173`. Opening `index.html` as a file can block the songs.

## Put it online so she can open it

The easiest free option is [Netlify Drop](https://app.netlify.com/drop):

1. Zip this folder **or** drag the whole project folder onto that page (include `index.html`, `styles.css`, `app.js`, and the `media/` folder).
2. Netlify gives you a public link like `https://something.netlify.app`.
3. Send Namti that link.

GitHub Pages also works if this repo is on GitHub: Settings → Pages → Deploy from `main` / root.

## Swap in your real paragraphs

Open `app.js` and replace the text inside `LETTERS` (the main letter) and `YAPS` (the four cards). Keep the same `{ title, body }` shape.

Your original photos stay in `Images/`. The four songs play in a **new random order** every time the envelope is opened.
