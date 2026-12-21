# Publish MathVerse 14.0 from GitHub to Vercel

The repository contains the application, tests and teaching materials. Vercel serves the contents of `docs` as a static website. The standalone classroom HTML is a separate download and is unnecessary for deployment.

## Update an existing deployment

Use the existing GitHub repository and Vercel project. This release builds on the v7 source archive. Check for any newer changes in your repository before copying the files.

1. Start with a clean working tree on your current production branch. Fetch the latest work with `git pull --ff-only`. Create a review branch with `git switch -c mathverse-v14`.
2. Extract the ZIP elsewhere. Copy its contents into the repository root, preserving `.git` and merging any local changes. Check for `docs/index.html` and `vercel.json` directly in that root. The offline HTML stays separate.
3. Open `docs/index.html`. Check the examples in README.md. Run `node --test` if Node.js is available.
4. Review `git status` and `git diff`, then run the following in your repository.

```sh
git add docs tests tools README.md PUBLISH.md WORKSHEET.md CONTRIBUTING.md vercel.json .gitignore .gitattributes
git diff --cached --stat
git commit -m "Upgrade MathVerse to version 14"
git push -u origin mathverse-v14
```

5. Check the preview if enabled, then merge the branch into your production branch on GitHub. Keep the project root at the repository root with output `docs`. Check the production URL in a signed-out browser. On the same origin and browser, existing lesson IDs, progress and language preferences are preserved. To undo this release, revert the merged pull request.

The remaining steps are for **new repositories**.

## 1. Prepare your copy

1. Extract the ZIP. Open the extracted folder that contains `README.md`, `vercel.json`, `docs` and `tests`. If you already have a repository, follow the existing-project note below instead of creating a new one.
2. Open `docs/index.html` in Chrome or Edge. Try a course and a practice question.
3. Check the project credits and decide whether to add a code license before publishing. Public visitors can view the site without an account.
4. Install [Git for Windows](https://git-scm.com/download/win) if you do not already use Git. Open a new terminal after installing it.

## 2. Create a blank repository

Go to [github.com/new](https://github.com/new). Choose your own account, enter **MathVerse** and select **Public** if you want a public repository. Leave the README, .gitignore and license initialization options off for this first push. Choose **Create repository**.

## 3. Push from Windows

Open the extracted MathVerse folder in File Explorer. Click the address bar, type `cmd` and press Enter. Run these commands one at a time. Replace `YOUR-USERNAME` with your actual GitHub username. If your repository has a different name, use its exact HTTPS address.

```sh
git --version
git init -b main
git add .
git status
git commit -m "Add MathVerse 14.0 with Graph Studio and new labs"
git remote add origin https://github.com/YOUR-USERNAME/MathVerse.git
git push -u origin main
```

Check the file list shown by `git status` before committing. It should include `docs/index.html` directly. Sign in through Git's browser prompt if asked. Keep account credentials out of the repository.

If Git asks who you are, set the identity for this repository and retry the commit.

```sh
git config user.name "Your display name"
git config user.email "Your verified or GitHub-provided private email address"
```

If the remote already has commits, clone it into a new folder, copy the contents of your extracted MathVerse folder into the clone and commit there. Preserve existing work. Avoid force pushing.

## 4. Connect Vercel once

1. Open [Vercel New Project](https://vercel.com/new). Sign in, connect GitHub if needed, and import the repository you just pushed.
2. Use the settings below. The included [vercel.json](vercel.json) selects the static preset and output directory. If an existing project has a custom build command, clear it. An enabled override with an empty build command skips the build.
3. Select **Deploy**. When it finishes, open the production address shown by Vercel. Copy that URL for students.
4. Check the address in a signed-out browser window. Visit **DSA → Sorting**, apply `3, 1, 2`, then advance a step. Open **Learn → اردو** and try a quiz. Test the same address on a phone.
5. Share a particular topic by copying its address after opening it. For example, the path `/#line-integrals` opens Line Integrals. A topic link works after a refresh without a server rewrite.

| Setting | Value |
| --- | --- |
| Root Directory | Repository root (the folder containing `vercel.json`) |
| Framework Preset | Other |
| Output Directory | `docs` |
| Build Command | Empty |
| Install Command | No dependencies, leave empty |
| Production branch | `main` for the commands above |
| Environment Variables | None |

If the site shows a 404, open the deployed commit on GitHub. Check that `vercel.json` and the `docs` folder are at the same level, and that the lowercase filename is `docs/index.html`. If you uploaded the wrapper folder, use that folder as the project root. If only you can view it, check the production URL and your deployment protection settings.

## 5. Publish later edits

After testing changes, use the following commands from the repository folder.

```sh
git add .
git status
git commit -m "Update MathVerse lessons"
git push
```

By default, Vercel deploys pushes to the production branch. Use a separate Git branch to review a preview before merging changes. When sharing the offline version again, rebuild it with `node tools/offline.cjs`. Updating the hosted site cannot update a saved copy on a student's computer.

## Official references

- [Vercel GitHub integration](https://vercel.com/docs/git/vercel-for-github)
- [Vercel build and output settings](https://vercel.com/docs/builds/configure-a-build)
- [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json)

## Release checklist for 14.0

- Keep the entire docs folder together, including the manifest, two app icons, service worker and fonts. Do not upload the ZIP itself as the website.
- The optional public feedback address is the `contact` constant in `docs/studio.js`. It starts empty. Students can still download a report or fill in a recipient in their own mail app. Use a public address only. No private credentials belong in this repository.
- Rebuild the portable HTML with `node tools/offline.cjs` after editing. The hosted app can cache its files after the first successful visit on HTTPS or localhost. For later releases, increment the cache name and update the asset list in `docs/sw.js` if any files change.
- Verify a guest session on the production domain, reopen a shared formula, test an existing bookmark such as `#stokes`, then reload after going offline. If a deployment asks visitors to log in, review project access settings before sharing the address.
- A saved experiment link can contain data. Test with synthetic inputs and keep personal student data out of screenshots and links.
