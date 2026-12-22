# GitHub Submission & Pages Deployment

## 1. Upload Assignment Repository (Required by Guidelines)
1. Sign in to GitHub and create a **public** repository named with your **Roll Number** (`RU-2026-00577`).
2. Upload the entire root folder contents (`README.md`, `profile-photo.jpg`, and `Unit-1/` through `Unit-5/`).
3. Verify all five unit folders, code files, supporting files, `Output_Screenshot.png`, and `README.md` are visible in the repository.

Optional Git commands (run inside the root assignment folder):

```bash
git init
git add .
git commit -m "Add Web Development Practical Assignment (Units 1-5)"
git branch -M main
git remote add origin https://github.com/ayushmanchoudhury-ai/RU-2026-00577.git
git push -u origin main
```

## 2. Deploy Personal Portfolio with GitHub Pages (Unit 5)
1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then click **Save**.
4. Once published, open `https://ayushmanchoudhury-ai.github.io/RU-2026-00577/Unit-5/` on desktop and mobile to verify the portfolio and image load correctly.
5. *(Optional)* You can also deploy `Unit-5/` contents in a standalone repo (e.g. `my-portfolio`) if you want a root-level portfolio URL `https://ayushmanchoudhury-ai.github.io/my-portfolio/`.
