# yanxu.io

Yan Xu’s personal website: selected research, visual experiments, and technical writing. Built with Quarto and published to GitHub Pages at <https://yanxu.io>.

The homepage follows Bio, Recent Work, Experience, Demo, Selected Publications, and Tech Blog. Recent Work highlights individual contributions to model development; large project videos show results before the publication list. Blog content is currently marked Under Development.

The homepage, navigation, and footer share a 1240px maximum width. Desktop bio text is 25px, Recent Work is about 23px, Experience is 22px, and publication metadata is 20px. Recent Work uses one concise contribution-and-purpose sentence per model. Inner text columns expand with the page; mobile layouts retain readable type and stack media and text. Blog and CV reading pages keep their narrower 720px measure.

## Preview and publish

Install [Quarto](https://quarto.org/docs/get-started/), then run:

```bash
bash scripts/preview.sh
```

Python 3.9+ is required; the profile renderer uses only the standard library. Quarto automatically runs it before building. To build without opening a browser:

```bash
quarto render
```

Pushing to `main` runs `.github/workflows/publish.yml` and deploys `_site/` to GitHub Pages. The custom domain is set in `CNAME`, `_quarto.yml`, and the repository’s Pages settings.

After rendering, `scripts/version_stylesheet.py` adds content hashes to the generated stylesheet, `assets/site.js`, and `assets/figure-viewer.js` filenames, then updates page links. This keeps cached CSS or interaction code from a different build from affecting the current page. Continue editing the original source files as usual.

### Private development

During development, keep changes local and open <http://127.0.0.1:4321> after starting the preview above. The helper rebuilds the site and explicitly binds to the loopback address, limiting preview access to this computer. Stop preview with `Ctrl+C`. It uses installed Quarto, with a fallback to the temporary runtime downloaded for this checkout.

The current public version on `yanxu.io` stays online; local edits do not update it. Push to `main` only when ready to publish. This repository is public, so pushing unfinished source to another branch would make that source public even though it does not deploy the site.

GitHub Pages does not offer password protection for personal sites. Private Pages publication is an Enterprise Cloud feature for eligible organization project sites; see [GitHub’s access-control documentation](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site). An online preview restricted to your identity needs authenticated hosting or an access-control service.

## Update personal information

Edit **`profile.json`**, then preview or render. `_includes/home.html`, `blog.html`, `cv.html`, `bio.html`, and `work.html` are generated; do not edit them directly.

- `bio`: an array of paragraphs; plain text, not HTML.
- `bio_links`: optional name-to-URL mapping. Each name is linked only at its first occurrence in the bio; longer names take precedence, so `Gemini Omni` stays a single link.
- `portrait`: an image path in `assets/`, or `null` for the notebook motif.
- `email`, `scholar`, `x`, `linkedin`: add the full profile URL, or just the address for `email`. Empty entries appear as non-clickable icons with a descriptive tooltip. Icons are ordered LinkedIn, Email, Google Scholar, GitHub, X.
- `github`: the profile or repository URL used by the GitHub icon.
- `cv_pdf`: a local PDF path or public URL used by the Experience CV link and the CV page’s View CV button. Keep the CV navbar URL in `_quarto.yml` in sync.
- `blog_published`: keep `false` to show only Under Development on the homepage and Blog page. Set `true` when ready to restore the writing index and interactive experiment.
- `recent_work`: contributions to recent models, displayed after the bio on the homepage and CV. Each entry has a model `title`, optional `years` and official product `url`, and a short `contribution` describing your specific role. Product links provide context; they do not establish personal attribution. Keep internal metrics and unannounced model versions out of public copy.
- `project_demos`: large video/GIF previews between Experience and Selected Publications. Each entry has a `title`, short `summary`, `links`, and either `video`/`poster` or `image`/`image_alt`. `media_note` is optional. For a video gallery, use a `title`, optional `summary`, and a `videos` array of entries with `title`, `video`, and `poster`. Each video can include a `prompt`, shown in smaller gray text below its product name. Galleries have two columns on desktop and stack on mobile. Keep web videos and posters in `assets/` with names ending in `-preview.mp4` and `-poster.jpg` so the build copies them. Videos start muted when visible; native controls allow playback and sound.
- `career`: timeline entries, latest first. Both the homepage and CV show `years`, organizations, roles or work areas, and work summaries. Use an open end date such as `2025–` for a current role. Write two plain-text sentences: `description` explains the work and methods; `impact` explains the qualitative result on a separate line. Optional `description_links` and `impact_links` map phrases to URLs, linking the first occurrence in their respective sentence. Do not publish internal metrics.

Example career entry:

```json
{
  "years": "2022 – present",
  "organization": "Organization name",
  "title": "Your role",
  "description": "What you did and the methods you used.",
  "impact": "The qualitative result of this work.",
  "url": "https://example.com/",
  "logo": "assets/organization.svg"
}
```

Use only dates and roles you have confirmed. `url` and `logo` are optional.

## Add research or multimedia

For a before-and-after gallery, combine each pair into one synchronized video with Before on top and After below, then set `"comparison": true` on that gallery video entry. The page labels both halves and preserves the combined 10:9 frame. The CamRM clips use the same crop for both halves: 24 pixels from the top and 48 from the bottom of each original 640 × 360 frame. This reduces height by 20% without stretching the images. The two examples sit side by side on desktop and stack on mobile. Earlier horizontal and full-height stacked assets are retained separately.

The homepage follows **Bio → Recent Work → Experience → Demo → Selected Publications → Tech Blog**. **Selected Publications** lists papers newest first, and **All Publications ↗** opens the Google Scholar profile configured in `scholar`. The Work navbar points to `#recent-work`; the existing `#project-demo` and `#selected-work` anchors remain available. Each publication shows its linked title, full author list, venue/year/status, action links, then a short one- or two-sentence summary in the same gray as the authors. Unconfirmed author lists are omitted; entries without a `Paper` URL keep plain-text titles. Add entries to `work` in that order:

```json
{
  "kind": "Research",
  "year": 2026,
  "venue": "Venue name",
  "title": "A short, readable headline",
  "paper_title": "The full paper title",
  "authors": "Author list",
  "summary": "What problem does this solve, and why should someone care?",
  "image": "assets/project-figure.png",
  "image_alt": "Describe what this figure shows.",
  "links": [
    {"label": "Paper", "url": "https://example.com/paper"},
    {"label": "Demo", "url": "https://example.com/demo"}
  ]
}
```

For a manuscript under review, use the venue name and a separate `status`, for example `"venue": "ICLR"`, `"year": 2027`, and `"status": "Under Review"`, displayed as **ICLR 2027 (Under Review)**. Use `"venue": "arXiv Preprint"` for verified arXiv manuscripts; OpenReview-only manuscripts stay **Preprint**. Keep `"links": []` until public links are available. Add the confirmed author list when ready.

When a paper has no figure yet, omit `image` and `image_alt`; it appears as a text entry. Add its own figure later to use the image-and-text layout.

For a playable video, add `"video": "assets/demo.mp4"`; `image` becomes its poster. Videos use controls and do not autoplay. For YouTube or Drive videos, add a `Video` link instead. Images enlarge when clicked. `paper_title` and `authors` are optional, so the same layout works for demos, talks, and visual projects.

Publications use open image-and-text rows with 50px between entries and no enclosing cards, shadows, or article rules. Rules are reserved for sections. Figures and videos have the same thin, light-gray border and remain static on desktop and touch devices. Figures retain a white frame and open in a keyboard-accessible preview. Readers can zoom, open the original, or close with Esc; without JavaScript the image link opens the original directly. Interface headings and short labels use Title Case; prose remains sentence case.

Put result videos in `project_demos`; keep the paper’s method figure in `work`. The current demos show prompt-to-ad generation and CamRM camera-motion comparisons. Videos play only while visible, pause when offscreen, and respect reduced-motion, data-saving, and manual pause preferences. Without JavaScript, native video controls remain available. Author lists are always shown in full.

Put smaller notebooks and figures in `experiments`; they appear under **From the Workbench** when `blog_published` is enabled. Existing drafts and experiment sources are retained while the public Blog page is a placeholder.

## Write a blog post

The blog index is `essays.qmd`. It currently shows **Under Development**. With `blog_published: true`, it uses a reading-first layout: title, contents navigation, then the essays. The three existing outlines remain drafts and have no read link until published.

1. Write the article in `posts/<slug>/index.qmd`:

   ```yaml
   ---
   title: "Article title"
   description: "A short introduction."
   author: "Yan Xu"
   date: 2026-10-16
   draft: true
   toc: true
   ---
   ```

2. Add Markdown headings, equations, code, figures, and notebook links. `posts/_metadata.yml` supplies the article style and an above-body table of contents.
3. Add or update its entry in `profile.json` → `writing`. Use a unique `id` with lowercase letters and hyphens, a title, subtitle, description, topics, status, published flag, and local `url` ending in `.qmd`.
4. When ready, set the article’s `draft: false`, the entry’s `published: true`, and its `status` to a useful label such as `Essay · 2026`. The blog title and read link then point to the article.
5. Preview, commit, and push.

Existing article URLs are preserved. Their source outlines remain directly accessible and clearly marked as works in progress. Changing `published` controls index links; it is not access control.

## Files

- `styles.css`: shared design, responsive layouts, and article typography.
- `assets/site.js`: the interactive temperature demonstration.
- `assets/figure-viewer.js`: accessible figure previews with zoom and keyboard controls.
- `assets/favicon.svg`: the dark-navy tab icon with a white Y; the previous YX variant is retained in `assets/favicon-yx.svg`.
- `scripts/render_profile.py`: generates static HTML from the profile data.
- `assets/portrait-original.jpg`: the original photo migrated from the supplied [CMU website](https://www.cs.cmu.edu/~yxu2/), preserved unchanged.
- `assets/portrait-scholar.jpg`: the current portrait, downloaded unchanged from the public Google Scholar profile photo.
- `assets/portrait-headshot.jpg`: the previous outdoor head-and-shoulders version, retained separately; [portrait sources and editing details](docs/portrait-edit.md).
- `assets/research-*`: paper figures, including the supplied CamRM overview, the official Co-Director pipeline, and figures migrated from the CMU website. [Figure sources](docs/research-assets.md).
- `notebooks/`: experiments; the Day 1 tokenizer notebook is linked from the blog.

The existing experimental work and learning roadmap are retained. Do not publish unsupported closed-model architecture or parameter-count claims; distinguish official facts, estimates, and unknowns.
