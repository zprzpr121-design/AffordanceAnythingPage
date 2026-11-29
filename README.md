# Affordance Anything — Project Page

Official static project website for **Affordance Anything** (*Pingrui Zhang\*, Shuo Li\*, Jie Hu† — Fudan University & Meituan Longcat*), ready for direct deployment on **GitHub Pages** with zero build steps.

## Directory Structure

```text
AAWeb/
├── index.html                  # Main project page (semantic HTML5, zero build step)
├── .nojekyll                   # Disables Jekyll processing on GitHub Pages
├── README.md                   # Deployment & customization guide
└── assets/
    ├── css/style.css           # Responsive academic editorial stylesheet
    ├── js/app.js               # Chapter sync, interactive 6-task dynamic player, tabs, lightbox, BibTeX copy
    ├── figures/                # High-DPI paper figures (PNG) & curated spatial capability overlays (JPG)
    ├── subtitles/              # WebVTT captions (demo_en.vtt)
    └── videos/                 # Web-optimized +faststart H.264 MP4s (all files < 42 MB)
```

## Deploy to GitHub Pages (3 Steps)

1. **Initialize & push to your GitHub repository**:
   ```bash
   cd /home/hadoop-mlm/zhangpingrui/AAWeb
   git init -b main
   git add .
   git commit -m "Initial Affordance Anything project page"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Enable GitHub Pages**:
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment**, set **Source** to `Deploy from a branch`.
   - Select Branch: `main` and Folder: `/ (root)`, then click **Save**.
3. **Access your live site** (usually live within 1–2 minutes):
   - Project repo: `https://<your-username>.github.io/<your-repo>/`
   - User/Org repo (`<your-username>.github.io`): `https://<your-username>.github.io/`

## Local Preview

```bash
cd /home/hadoop-mlm/zhangpingrui/AAWeb
python3 -m http.server 8080
# Open http://localhost:8080 in your browser
```

## Updating Links Before Public arXiv Release

Once your arXiv ID, GitHub code repository, and HuggingFace dataset links are ready, update these two blocks in `index.html`:
1. **Action Bar Buttons** (`arXiv Paper`, `Code & Checkpoints`, `PhysAfford Benchmark`): replace `href="#"` and remove `data-coming-soon="..."` with your live URLs and `target="_blank" rel="noopener"`.
2. **BibTeX Block** (`#bibtexCode`): replace `arXiv:26XX.XXXXX` with your assigned arXiv identifier.
