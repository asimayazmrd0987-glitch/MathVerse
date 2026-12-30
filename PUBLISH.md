# Running and publishing MathVerse 24

## Option 1 · Personal or offline use

Extract the entire ZIP. Open MathVerse-v24-Offline.html in a modern browser. You can copy that one file to a USB drive. Some school browsers disable local HTML or browser storage. In that case use the local server below. You can also open docs/index.html with the docs folder intact.

## Option 2 · Local accounts, classes and sync

1. Install Node.js 24 LTS or newer. Check the installation with `node --version`.
2. Open the project folder. On Windows, double-click Start-Server.cmd, or open Terminal there and run `node server.cjs`. No npm install is required.
3. Visit [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Leave the terminal open. The first run creates study.sqlite beside server.cjs. Keep this file private.
4. Open **Account & backups**, choose a unique username of 3–30 letters, numbers, hyphens or underscores, and a password of at least 10 characters. Choose **Register**. Later use **Sign in**. This teaching server has no email recovery.
5. **Upload study data** writes the local profile to your signed-in account after confirmation. On a second device connected to the same hosted server, sign in and choose **Restore from server**. Save a local JSON backup first. Sync is manual and replaces a whole copy. A version mismatch blocks a stale upload.
6. **Sign out** ends the server session. Personal study data stays in a separate profile for that account. On a shared computer, use a private browser window, start a disposable session before studying, export first and sign out. Close every private window afterwards.
7. Stop the server with Ctrl+C. Back up the SQLite file with the server stopped, including any journal files.

Localhost refers to the computer opening the link. Sharing a localhost URL will not give other people access to your laptop. Use a deployed server for multiple computers.

## Try a class

1. Register a teacher account and open **Classroom**. Enter a title, select Beam bending, set the three values and choose a measurement for students to calculate.
2. **Download worksheet** creates a text exercise offline. **Publish to class** saves an assignment on the running server. Share the generated code only with the intended students.
3. In another browser profile, register a student account on the same deployment. Open **Classroom**, enter the code and choose **Load assignment**.
4. Enter a number in the requested unit and explain the method. The teacher can see the username, answer, correctness and reasoning. A resubmission replaces the previous attempt.
5. Open the teacher dashboard, select **Refresh**, review explanations and download the gradebook CSV. The server grades only the number. Anyone with an account may create an assignment and see the submissions for their own assignments. This is for practice, not a proctored exam.

## Optional AI tutor

Local explanations, examples and the original bilingual lessons work without AI. For live questions the administrator supplies an OpenAI API key to the Node server as an environment secret. This may incur API charges. Do not put credentials in the website, a public repository, screenshots, shared backups or the offline file.

- Set OPENAI_API_KEY through the hosting provider’s secret manager. By default the server requests gpt-4.1-mini. Set MV_MODEL to another Responses API text model available to the account if needed.
- Restart the server. Sign in, open a lab and select **Study tutor**. Expand the working context before sending a question. The server sends that context and question to OpenAI, with response storage disabled in the API request. The provider’s own processing terms still apply.
- Leave student identifiers, private datasets and grades out of questions. Have an instructor verify any AI-generated calculations. Limit access and spending before enabling a paid key. This server allows registration by visitors, including use of AI by registered users if enabled.
- Without a configured key the app shows the local study guide. There is no pretend AI response. A ChatGPT subscription by itself does not supply a developer API key.

## Option 3 · Static site

Use a GitHub repository and publish the contents of docs/ through GitHub Pages. In repository Settings → Pages choose deployment from the main branch, then choose /docs. Vercel can also serve docs/ using the included vercel.json. The static deployment includes guest learning, calculator, keyboard, reports, local backups and PWA caching. It does not run server.cjs. Keep assets under the same path. When deploying a changed build, change the cache name in docs/sw.js so clients receive the new files.

### Updating an existing Vercel project

1. Keep a copy of your existing source. Check for changes made since the V23 package.
2. Place the contents of the extracted MathVerse folder at the project root. Keep your own Git history and local secrets. The root should contain vercel.json and docs/index.html.
3. Use docs as the static output directory. The JavaScript and styles are already built. Check a preview first. Open the beam example, verify the 22.5 mm target, then open the IPv4 lab and export a plan.
4. Promote the tested preview through your existing Vercel project when you are ready to update the public site. Keep the previous deployment available for rollback.
5. Existing users may need to reload once more when the service worker changes. Back up study data before clearing browser storage.

## Option 4 · Shared hosted classroom

Use a Node 24 service with a persistent volume and a single server process. A stateless function will not preserve the SQLite file. Put the app at the host root and serve the static files and the API through the same origin.

| Setting | Recommended hosted value |
| --- | --- |
| Build command | No compilation needed |
| Start command | node server.cjs |
| HOST | 0.0.0.0 inside the hosting container |
| PORT | The assigned private service port |
| MV_DB | A private persistent path such as /data/study.sqlite |
| MV_SECURE | 1 when publishing through HTTPS |
| OPENAI_API_KEY | Optional private server secret |
| MV_MODEL | Optional configured model name |

Use HTTPS and preserve the public Host header when proxying. Do not expose the project root as a public directory. Serve only docs/ plus the API endpoints provided by the server. Make an external backup of the database, confirm password and session handling, verify access from a second browser and set up data retention and deletion procedures with your institution.

The server is intended for a small pilot. Before a public launch, add your institution’s enrollment and password recovery process, operator controls for AI costs and abuse, consent and privacy notices, capacity testing and an independent security review. Do not commit user data or secrets. The included .gitignore covers common local database and environment filenames.
