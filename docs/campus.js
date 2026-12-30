globalThis.Campus20 = (() => {
  let A,
    es,
    draw,
    link,
    session = {},
    ready,
    task,
    ctx = () => "",
    labNow,
    host;
  const names = [
    "saved",
    "marks",
    "notes",
    "theme",
    "lang",
    "lite",
    "trials",
    "days",
    "missed",
    "last",
    "recent",
    "calcHistory",
    "degrees",
    "course24", "mastery20", "mastery23", "reviews23", "drafts23", "portfolio23", "mission23", "lesson23",
    "plan20",
    "locale",
    "records20",
    "reflections20",
    "explanations20",
  ];
  const $ = (id) => document.getElementById(id);
  function backup() {
    const data = {};
    for (const k of names) {
      const v = A.read(k, null);
      if (v !== null) data[k] = v;
    }
    data.completed = JSON.parse(StudyStore.getItem("mathverse.completed.v1") || "[]");
    if(new Blob([JSON.stringify(data)]).size>1998000)throw Error("Backup exceeds 2 MB. Export large datasets and clear unneeded readings before retrying.");
    return { version: 20, created: new Date().toISOString(), data };
  }
  function restore(obj) {
    if (obj?.version !== 20 || !obj.data || typeof obj.data !== "object" || Array.isArray(obj.data))
      throw Error("Choose a MathVerse backup in format 20 (versions 20–24).");
    const data = obj.data,
      raw = JSON.stringify(data);
    if (raw.length > 2e6 || Object.keys(data).some((k) => ![...names, "completed"].includes(k)))
      throw Error("Unexpected backup contents.");
    const arrays = "saved marks trials days missed recent calcHistory completed".split(" ");
    for (const [k, v] of Object.entries(data)) {
      if (arrays.includes(k) && !Array.isArray(v)) throw Error("Invalid field " + k);
      if (
        ["saved", "calcHistory"].includes(k) &&
        !v.every((t) => Array.isArray(t) && t.length === 2 && t.every((x) => typeof x === "string"))
      )
        throw Error("Invalid list.");
      if (["recent", "marks", "days"].includes(k) && !v.every((t) => typeof t === "string"))
        throw Error("Invalid records.");
      if (["completed", "missed"].includes(k) && !v.every((t) => Number.isInteger(t) && t >= 0 && t < 40))
        throw Error("Invalid topic list.");
      if (
        ["records20", "reflections20", "mastery20", "mastery23", "explanations20"].includes(k) &&
        (!v || typeof v !== "object" || Array.isArray(v))
      )
        throw Error("Invalid progress.");
      if (
        k === "records20" &&
        Object.entries(v).some(
          ([id, rows]) =>
            !Object.hasOwn(Engineering.byId, id) ||
            !Array.isArray(rows) ||
            rows.length > 12 ||
            rows.some(
              (row) => !Engineering.validParams(Engineering.byId[id], row),
            ),
        )
      )
        throw Error("Invalid trial table.");
      if (
        ["mastery20","mastery23"].includes(k) &&
        Object.values(v).some(
          (ids) => !Array.isArray(ids) || ids.length > 3 || ids.some((x) => ![0, 1, 2].includes(x)),
        )
      )
        throw Error("Invalid progress list.");
      if (
        k === "trials" &&
        v.some((pair) => !Array.isArray(pair) || pair.length !== 2 || pair.some((x) => typeof x !== "string"))
      )
        throw Error("Invalid exam records.");
      if (["reflections20","explanations20"].includes(k) &&
          Object.entries(v).some(([id,value])=>!Object.hasOwn(Engineering.byId,id) ||
            typeof value !== "string" || value.length > (k==="reflections20"?1600:1200)))
        throw Error("Invalid lab note.");
      if (k==="course24" && !Curriculum24.valid(v)) throw Error("Invalid course progress.");
      if (k.endsWith("23") && !Experience23.validate(k,v)) throw Error("Invalid study data in "+k);
      if(k==="locale"&&![0,1,2,3].includes(v))throw Error("Invalid language.");
      if (k === "notes" && typeof v !== "string") throw Error("Invalid notes.");
      if (k === "last" && !Object.hasOwn(A.labs, v)) throw Error("Unknown route.");
      if (
        k === "trials" &&
        v.some((row) => !row || typeof row !== "object" || JSON.stringify(row).includes("<"))
      )
        throw Error("Invalid exam record.");
      if (k === "saved" && v.some((row) => !Object.hasOwn(A.labs, row[1].split("?")[0])))
        throw Error("Unknown saved experiment.");
    }
    if (
      !confirm(
        "Replace the current study data in this browser with this backup? Download a copy of your work first.",
      )
    )
      return;
    const entries = [...names, "completed"].map((k) => [
      k,
      k === "completed" ? "mathverse.completed.v1" : "mv14." + k,
    ]);
    const before = entries.map(([, k]) => [k, StudyStore.getItem(k)]);
    try {
      for (let [k, store] of entries)
        if (k in data) StudyStore.setItem(store, JSON.stringify(data[k]));
        else StudyStore.removeItem(store);
    } catch (e) {
      for (let [key, val] of before)
        if (val == null) StudyStore.removeItem(key);
        else StudyStore.setItem(key, val);
      throw e;
    }
    location.reload();
  }
  async function request(path, data = {}) {
    if (location.protocol === "file:") throw Error("Open the optional server to use this feature.");
    const r = await fetch("./api/" + path, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json", "X-MathVerse": "20" },
      body: JSON.stringify(data),
    });
    if (!r.headers.get("content-type")?.includes("application/json"))
      throw Error("Start the optional MathVerse server to use accounts and classes.");
    const x = await r.json();
    if (!r.ok) throw Error(x.error || "Could not complete request.");
    return x;
  }
  const button = (k, t, active = false) =>
    '<button class="mvb ' + (active ? "primary" : "") + '" data-campus="' + k + '">' + es(t) + "</button>";
  const field = (label, ident, placeholder = "", type = "text") =>
    "<label>" +
    label +
    '<input autocomplete="' +
    (type === "password" ? "current-password" : "off") +
    '" type="' +
    type +
    '" id="' +
    ident +
    '" placeholder="' +
    es(placeholder) +
    '"></label>';
  const card = (name, txt) => '<section class="panel20"><h2>' + name + "</h2>" + txt + "</section>";
  const options = () =>
    Learning23.tasks.map((l) => '<option value="' + l.id + '">' + es(l.title) + "</option>").join("");
  const status = '<p id="status20" role="status"></p>';
  function init(api, helpers) {
    A = api;
    es = A.esc;
    draw = helpers.draw;
    link = helpers.link;
    ctx = helpers.context;
    labNow = helpers.labNow;
    document.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-campus]");
      if (!b) return;
      b.disabled = true;
      try {
        await command(b.dataset.campus);
      } catch (err) {
        warn(err.message);
      } finally {
        b.disabled = false;
      }
    });
  }
  function warn(s) {
    if ($("status20")) $("status20").textContent = s;
    else A.toast(s);
  }
  async function update() {
    try {
      session = await request("status");
      ready = true;
      if((session.user||"")!==StudyStore.who()){
        if(session.user) StudyStore.change(session.user);
        else StudyStore.reset();
        location.reload();
      }
    } catch {
      session = {};
      ready = false;
    }
  }
  function display(key) {
    const page = $("stage20");
    host = page;
    const account = key === "account";
    page.innerHTML =
      "<h1>" +
      (account ? "Account & backups" : "Classroom") +
      "</h1>" +
      status +
      '<div class="split20"><div id="left20"></div><div id="right20"></div></div>';
    if (account)
      $("left20").innerHTML =
        card(
          "Device privacy",
          (StudyStore.shared()?"<p>Disposable session. Export your work before signing out or clearing this tab.</p>":"<p>Personal device. Each signed-in profile keeps a separate local copy. On a public PC use a private browser window and a disposable session.</p>")+
          button("temporary",StudyStore.shared()?"Clear session and exit":"Start disposable session")
        ) + card(
          "Language & display",
          '<label>Interface language<select id="locale20">' +
            ["English", "اردو", "Español", "العربية"]
              .map(
                (x, i) =>
                  '<option value="' +
                  i +
                  '" ' +
                  (A.read("locale", 0) === i ? "selected" : "") +
                  ">" +
                  x +
                  "</option>",
              )
              .join("") +
            "</select></label><p>Navigation and the five-minute circuit lesson support four languages. Foundation lessons support English and Urdu. Many technical explanations use English.</p>" +
            A.btn("theme", "Switch light / dark", "sun") +
            A.btn("lite", "Reduced 3D detail " + (A.state().lite ? "✓" : ""), "bolt"),
        ) +
        card(
          "Study backup",
          "<p>Your notes, saved experiments, progress and calculator history stay in this browser. Export before changing devices. Keep backups private.</p>" +
            button("backup", "Download backup", true) +
            '<label>Restore from a JSON backup<input type="file" id="file20" accept=".json"></label>',
        );
    if (account) {
      $("locale20").onchange = (e) => {
        A.write("locale", +e.target.value);
        A.write("lang", +e.target.value === 1 ? "ur" : "en");
        location.reload();
      };
      $("file20").onchange = async (e) => {
        try {
          const f = e.target.files[0];
          if (!f || f.size > 2e6) throw Error("Choose a backup smaller than 2 MB.");
          restore(JSON.parse(await f.text()));
        } catch (x) {
          warn(x.message);
        }
      };
    } else
      $("left20").innerHTML =
        card(
          "Join an assignment",
          field("Classroom code", "code20", "12 characters") +
            button("join", "Load assignment", true) +
            '<div id="task20"></div>',
        ) +
        card(
          "Design an assignment",
          field("Title", "title20", "Example: Lab 01") +
            '<label>Lab<select id="which20">' +
            options() +
            '</select></label><div id="spec20"></div>' +
            button("create", "Publish to class", true) +
            button("worksheet", "Download worksheet") +
            "<p>Worksheets work offline. Online assignments use a private code. Anyone with the code and an account can submit.</p>",
        );
    if (!account) {
      if(A.read("task23",null))$("task20").innerHTML=button("resumeTask","Resume assignment");
      $("which20").onchange = spec;
      spec();
    }
    $("right20").innerHTML = "<p>Checking available services…</p>";
    update().then(async () => {
      if (page !== $("stage20")) return;
      const panel = $("right20");
      panel.innerHTML = !ready
        ? card(
            "Offline workspace",
            "<p>Accounts, shared classes and cloud sync need the included server. Run <code>node server.cjs</code> from the project folder, then open <b>http://127.0.0.1:4173</b>. Guest tools work without it.</p>",
          )
        : !session.user
          ? card(
              "Sign in or register",
              "<p>Sign in to your own workspace. Guest work stays separate.</p>" +
                field("Username", "user20", "3–30 letters, digits, _ or -") +
                field("Password", "pass20", "10 or more characters", "password") +
                button("login", "Sign in", true) +
                button("register", "Register") +
                (StudyStore.shared()?"":'<label><input id="copyGuest23" type="checkbox"> Copy my personal guest work into a new registration</label>'),
            )
          : card(
              "Signed in as " + es(session.user),
              button("logout", "Sign out") +
                link(account ? "classroom" : "account", account ? "Classroom" : "Account") +
                "<p>Sign out before another person uses this device. Export disposable work first.</p>",
            );
      if (session.user && account)
        panel.innerHTML += card(
          "Manual sync",
          "<p>Server version " +
            session.version +
            ". Upload replaces this account’s server copy. Review the included categories before confirming. Restore replaces the current profile.</p>" +
            button("push", "Upload study data", true) +
            button("pull", "Restore from server"),
        );
      if (session.user && !account) {
        try {
          const { tasks, joined } = await request("dashboard");
          panel.innerHTML +=
            card(
              "Teacher dashboard",
              button("refresh", "Refresh") +
                button("csv", "Gradebook CSV") +
                (tasks
                  .map(
                    (t) =>
                      '<section class="assignment20"><b>' +
                      es(t.title) +
                      "</b><p>" +
                      es(Learning23.byId[t.lab].title) +
                      " · Code <code>" +
                      t.code +
                      "</code></p><p>" +
                      t.grades.filter((g) => g.ok).length +
                      " correct / " +
                      t.grades.length +
                      " submissions</p>" +
                      t.grades
                        .map(
                          (g) =>
                            "<details><summary>" +
                            es(g.name) +
                            " · " +
                            (g.ok ? "Correct" : "Review") +
                            " · " +
                            g.answer +
                            "</summary><p>" +
                            es(g.notes) +
                            "</p></details>",
                        )
                        .join("") +
                      "</section>",
                  )
                  .join("") || "<p>Create an assignment and share its code.</p>"),
            ) +
            card(
              "My submissions",
              joined
                .map((t) => "<p>" + es(t.title) + " · " + (t.ok ? "Correct" : "Review") + "</p>")
                .join("") || "<p>No submissions yet.</p>",
            );
        } catch (e) {
          warn(e.message);
        }
      }
    });
  }
  function spec() {
    const lab = Learning23.byId[$("which20").value];
    $("spec20").innerHTML =
      lab.inputs
        .map(
          ([n, u, x, min, max, step], i) =>
            "<label>" +
            es(n + " " + u) +
            '<input type="number" id="a20' +
            i +
            '" value="' +
            x +
            '" min="' +
            min +
            '" max="' +
            max +
            '" step="' +
            step +
            '"></label>',
        )
        .join("") +
      '<label>Ask for<select id="o20">' +
      lab.outputs.map(([n, u], i) => '<option value="' + i + '">' + es(n + " " + u) + "</option>").join("") +
      "</select></label>";
  }
  function question(t) {
    const l = Learning23.byId[t.lab];
    return (
      t.title +
      "\n" +
      l.title +
      "\n" +
      JSON.parse(t.params)
        .map((q, i) => l.inputs[i][0] + " = " + q + " " + l.inputs[i][1])
        .join("\n") +
      "\nFind " +
      l.outputs[t.field].join(" ") +
      " and explain your reasoning."
    );
  }
  async function command(k) {
    switch (k) {
      case "backup":
        A.download("MathVerse-24-backup.json", JSON.stringify(backup(), null, 2), "application/json");
        break;
      case "login":
      case "register":
        {const copy=k==="register" && $("copyGuest23")?.checked;
        const result=await request(k, { name: $("user20").value, password: $("pass20").value });
        StudyStore.change(result.user,copy);StudyStore.notify();
        location.reload();}
        break;
      case "temporary":
        if(!confirm("Change session? Export any disposable work first. This also signs you out."))return;
        if(session.user)await request("logout");
        StudyStore.notify();StudyStore.toggle();
        break;
      case "logout":
        if(StudyStore.shared()&&!confirm("Clear disposable study data and sign out? Export first if needed."))return;
        await request(k);
        StudyStore.reset();StudyStore.notify();
        location.reload();
        break;
      case "push":
        if (
          confirm(
            "Replace the backup for "+session.user+"? Includes private readings and notes if listed.\n"+Object.keys(backup().data).join(", "),
          )
        ) {
          await request("push", { user: session.user, version: session.version, backup: backup() });
          draw();
          A.toast("Sync complete");
        }
        break;
      case "pull": {
        const r = await request("pull");
        if (!r.backup) throw Error("No server backup yet.");
        restore(r.backup);
        break;
      }
      case "refresh":
        draw();
        break;
      case "worksheet":
      case "create": {
        const params = [0, 1, 2].map((i) => {
          let f = $("a20" + i);
          if (!f.value || !f.checkValidity()) throw Error("Use the parameter ranges for this lab.");
          return +f.value;
        });
        const body = {
          title: $("title20").value || "Engineering assignment",
          params,
          lab: $("which20").value,
          field: +$("o20").value,
        };
        if (k === "worksheet")
          A.download(
            "Worksheet.txt",
            question({ ...body, params: JSON.stringify(params) }) +
              "\n\nPrediction\n\nCalculation\n\nUnits and assumptions\n\nConclusion\n",
          );
        else {
          const t = await request(k, body);
          draw();
          warn("Share code " + t.code);
        }
        break;
      }
      case "resumeTask":
      case "join": {
        const saved=A.read("task23",null);
        task=k==="join"?await request("task",{code:$("code20").value.trim()}):saved?.task;
        if(!task||!Object.hasOwn(Learning23.byId,task.lab))throw Error("Open an assignment first.");
        const previous=saved?.task?.code===task.code?saved:{};
        $("task20").innerHTML =
          "<pre>" +
          es(question(task)) +
          "</pre>" +
          link(Learning23.taskLink(task.lab,JSON.parse(task.params)),"Explore model") +
          "<p>Drafts stay on this device. Resume from Classroom and submit when connected.</p>"+
          field("Numeric answer in the stated unit", "answer20") +
          '<label>Reasoning<textarea id="reason20" maxlength="1000"></textarea></label><p>The teacher receives your username, answer and explanation. Only the number is automatically graded. A new submission replaces the previous one.</p>' +
          button("submit", "Submit answer", true);
        $("answer20").value=previous.answer||"";
        $("reason20").value=previous.notes||"";
        const keep=()=>A.write("task23",{task,answer:$("answer20").value,notes:$("reason20").value});
        $("answer20").oninput=$("reason20").oninput=keep;
        keep();
        break;
      }
      case "submit": {
        const input = Experiments.parseNumber($("answer20").value);
        if (!Number.isFinite(input)) throw Error("Enter a number in the stated unit.");
        if(!$("reason20").value.trim())throw Error("Write a short explanation so your teacher can review it.");
        const r = await request("submit", { code: task.code, answer: input, notes: $("reason20").value });
        A.write("task23",null);
        warn(r.ok ? "Correct. Saved to class." : "Saved. Review units and try again.");
        break;
      }
      case "csv": {
        const { tasks } = await request("dashboard");
        let rows = [
          ["Assignment", "Code", "Student", "Answer", "Correct"],
          ...tasks.flatMap((t) => t.grades.map((g) => [t.title, t.code, g.name, g.answer, g.ok])),
        ];
        A.download(
          "Gradebook.csv",
          rows
            .map((row) =>
              row
                .map((x) =>
                  typeof x === "number"
                    ? x
                    : '"' +
                      String(x)
                        .replace(/^[=+@-]/, "'$&")
                        .replaceAll('"', '""') +
                      '"',
                )
                .join(","),
            )
            .join("\n"),
          "text/csv",
        );
        break;
      }
      case "ask": {
        const q = $("ask20").value.trim();
        if (!q) throw Error("Type a question first.");
        const r = await request("ask", { question: q, context: $("context20").textContent });
        if ($("response20")) $("response20").textContent = r.answer;
        break;
      }
    }
  }
  function tutor() {
    const l = labNow();
    A.pop(
      "Study tutor",
      '<div class="tutor20"><h3>' +
        es(l?.title || A.state().lab.title) +
        "</h3><p>" +
        es(l?.note || A.state().lab.guide) + "</p>" + Experience23.tutor(A,l) + "<p>" +
        '</p><details><summary>Show working context</summary><pre id="context20">' +
        es(ctx()) +
        "</pre></details>" +
        status +
        '<div id="ai20">Checking optional AI…</div><div id="response20" aria-live="polite"></div></div>',
    );
    const target = $("ai20");
    update().then(() => {
      target.innerHTML =
        session.user && session.ai
          ? '<label>Ask about this lab<textarea id="ask20" maxlength="800" placeholder="Why does this result change?"></textarea></label><p>This sends your question and the context shown above to OpenAI. Leave out personal data. Verify numerical results.</p>' +
            button("ask", "Ask AI", true)
          : "<p>Offline study guide. For live questions, sign in on the included server with an OpenAI API key configured by its administrator.</p>" +
            link("account", "Account & setup");
    });
  }
  return { init, display, tutor, backup };
})();
