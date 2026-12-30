globalThis.MV20 = (() => {
  const { dept, labs, byId } = Engineering;
  const $ = (id) => document.getElementById(id),
    fmt = (x) => String(+x.toPrecision(6)),
    esc = (x) => A.esc(x),
    labNow = () => byId[A.state().key];
  let A,
    locale = 0,
    selection = -1,
    current,
    values,
    bench,
    circuits,
    cam,
    quiz,
    tick,
    grades = {},
    plan;
  const translations = {
    "Field challenges":["عملی مسائل","Retos prácticos","تحديات عملية"],
    "Portfolio":["میرا کام","Portafolio","ملف الإنجاز"],
    "Save to portfolio":["کام محفوظ کریں","Guardar en portafolio","حفظ في الملف"],
    "View portfolio":["میرا کام دیکھیں","Ver portafolio","عرض الملف"],
    "Start challenge":["شروع کریں","Empezar reto","ابدأ التحدي"],
    "Export portfolio":["کام ڈاؤن لوڈ کریں","Exportar portafolio","تصدير الملف"],
    "Design brief":["عملی سوال","Objetivo","هدف التصميم"],
    "Check design":["ڈیزائن جانچیں","Verificar diseño","تحقق من التصميم"],
    "New question":["نیا سوال","Nueva pregunta","سؤال جديد"],
    "Try independently":["خود کوشش کریں","Intentar sin ayuda","حاول بنفسك"],
    "Hint":["اشارہ","Pista","تلميح"],
    "Check your understanding":["اپنی سمجھ جانچیں","Comprueba lo aprendido","اختبر فهمك"],
    "Follow the current":["رو کا راستہ","Sigue la corriente","تتبّع التيار"],
    "Predict the current through R1. Toggle the switch to test your prediction.":["پہلی مزاحمت میں رو کا اندازہ لگائیں اور سوئچ سے جواب جانچیں۔","Predice la corriente en R1 y cambia el interruptor para comprobarla.","توقّع التيار في المقاومة الأولى ثم غيّر وضع المفتاح للتحقق."],
    "Open switch":["سوئچ کھولیں","Abrir interruptor","افتح المفتاح"],
    "Close switch":["سوئچ بند کریں","Cerrar interruptor","أغلق المفتاح"],
    "Battery current":["بیٹری کی رو","Corriente de batería","تيار البطارية"],
    "Open":["کھلا","Abierto","مفتوح"],
    "Closed":["بند","Cerrado","مغلق"],
    "Measurements":["پیمائش","Mediciones","القياسات"],
    "Pin current trial":["تجربہ محفوظ کریں","Fijar ensayo","تثبيت التجربة"],
    "Saved work restored":["محفوظ کام بحال ہوا","Trabajo restaurado","تمت استعادة العمل"],
    "Draft saved on this device":["مسودہ محفوظ ہو گیا","Borrador guardado aquí","تم حفظ المسودة محليًا"],
    "Export lesson":["سبق محفوظ کریں","Exportar informe","تصدير الدرس"],
    "Device privacy":["رازداری","Privacidad","خصوصية الجهاز"],
    "Start disposable session":["عارضی نشست شروع کریں","Iniciar sesión temporal","بدء جلسة مؤقتة"],
    "Clear session and exit":["نشست صاف کر کے نکلیں","Borrar sesión y salir","مسح الجلسة والخروج"],
    "First try without hints earns credit. Help starts a guided attempt.":["بغیر اشارے کے پہلی کوشش پر نمبر ملتے ہیں۔","El primer intento sin pistas cuenta. Pedir ayuda inicia una práctica guiada.","تحتسب المحاولة الأولى دون مساعدة. التلميح يبدأ تدريبًا موجهًا."],
    "Engineering labs": ["انجینئرنگ لیبز", "Laboratorios", "مختبرات الهندسة"],
    Departments: ["شعبہ جات", "Departamentos", "الأقسام"],
    "Learning path": ["تعلیمی راستہ", "Plan de estudio", "مسار التعلم"],
    "Formula sheets": ["فارمولا شیٹس", "Formularios", "أوراق الصيغ"],
    "My learning": ["میری تعلیم", "Mi progreso", "تقدمي"],
    "Graph studio": ["گراف اسٹوڈیو", "Gráficas", "الرسوم البيانية"],
    "Step solver": ["مرحلہ وار حل", "Solución paso a paso", "الحل بالخطوات"],
    Calculator: ["کیلکولیٹر", "Calculadora", "الحاسبة"],
    Classroom: ["کلاس روم", "Aula", "الفصل"],
    "Account & backups": ["اکاؤنٹ اور بیک اپ", "Cuenta y copias", "الحساب والنسخ"],
    Notebook: ["نوٹ بک", "Cuaderno", "دفتر الملاحظات"],
    "Practice & exams": ["مشق اور امتحان", "Prácticas y exámenes", "التدريب والاختبارات"],
    "Saved work": ["محفوظ کام", "Trabajo guardado", "العمل المحفوظ"],
    Courses: ["کورسز", "Cursos", "الدورات"],
    "Study tools": ["تعلیمی اوزار", "Herramientas", "أدوات التعلم"],
    "Send feedback": ["رائے دیں", "Comentarios", "إرسال تعليق"],
    Settings: ["ترتیبات", "Ajustes", "الإعدادات"],
    "Study tutor": ["استاد", "Tutor", "المعلم"],
    "Find a lab": ["لیب تلاش کریں", "Buscar laboratorio", "ابحث عن مختبر"],
    "Open lab": ["لیب کھولیں", "Abrir laboratorio", "افتح المختبر"],
    "Run experiment": ["تجربہ کریں", "Experimentar", "ابدأ التجربة"],
    "All departments": ["تمام شعبے", "Todos los departamentos", "كل الأقسام"],
    Controls: ["کنٹرول", "Controles", "أدوات التحكم"],
    Parameters: ["متغیرات", "Parámetros", "المتغيرات"],
    Reset: ["دوبارہ", "Reiniciar", "إعادة ضبط"],
    Learn: ["سیکھیں", "Aprender", "تعلم"],
    Play: ["شروع", "Iniciar", "تشغيل"],
    Pause: ["رکیں", "Pausa", "توقف"],
    "Lab report": ["لیب رپورٹ", "Informe", "تقرير المختبر"],
    "Check answer": ["جواب چیک کریں", "Comprobar", "تحقق"],
    Beginner: ["ابتدائی", "Básico", "مبتدئ"],
    Intermediate: ["درمیانی", "Intermedio", "متوسط"],
    Advanced: ["اعلیٰ", "Avanzado", "متقدم"],
    Physics: ["طبیعیات", "Física", "الفيزياء"],
    "Computer science": ["کمپیوٹر سائنس", "Informática", "علوم الحاسوب"],
    "Machine learning": ["مشین لرننگ", "Aprendizaje automático", "تعلم الآلة"],
    Algorithms: ["الگورتھم", "Algoritmos", "الخوارزميات"],
    "Check your input": ["اپنا اندراج چیک کریں", "Revisa los datos", "تحقق من الإدخال"],
    Close: ["بند کریں", "Cerrar", "إغلاق"],
    Calculate: ["حساب کریں", "Calcular", "احسب"],
    Clear: ["صاف کریں", "Borrar", "مسح"],
    Solve: ["حل", "Resolver", "حل"],
    "Math keyboard": ["ریاضی کی بورڈ", "Teclado matemático", "لوحة الرياضيات"],
    Workspace: ["کام کی جگہ", "Espacio de trabajo", "مساحة العمل"],
    Search: ["تلاش", "Buscar", "بحث"],
    "How the results are calculated": ["نتائج کا حساب کیسے لگایا گیا؟", "Cómo se calculan los resultados", "كيف تُحسب النتائج"],
    "Change": ["تبدیل کریں", "Variar", "تغيير"],
    "Observe": ["مشاہدہ کریں", "Observar", "ملاحظة"],
    "Before and after": ["پہلے اور بعد میں", "Antes y después", "قبل وبعد"],
    "Work backwards from a result": ["مطلوبہ نتیجے سے آغاز کریں", "Partir de un resultado", "ابدأ من النتيجة المطلوبة"],
    "Live experiment": ["عملی تجربہ", "Experimento en vivo", "تجربة مباشرة"],
    "Values are rounded for display. Calculations use full precision.": [
      "آسانی کے لیے نتائج کو مختصر دکھایا گیا ہے۔ حساب میں مکمل قدر استعمال ہوتی ہے۔",
      "Los valores se redondean al mostrarlos. El cálculo mantiene toda la precisión.",
      "تُقرّب القيم عند العرض فقط وتستخدم الحسابات الدقة الكاملة."
    ],
    "Make a prediction": ["پہلے اندازہ لگائیں", "Haz una predicción", "توقع النتيجة"],
    "Higher": ["زیادہ", "Mayor", "أعلى"],
    "Lower": ["کم", "Menor", "أقل"],
    "Unchanged": ["کوئی تبدیلی نہیں", "Sin cambio", "دون تغيير"],
    "Test this change": ["تبدیلی آزمائیں", "Probar cambio", "اختبر التغيير"],
    "Try sample data": ["نمونہ ڈیٹا آزمائیں", "Probar ejemplo", "جرّب بيانات نموذجية"],
    "Export residuals CSV": ["فرق کی فائل", "Exportar residuos CSV", "تصدير الفروق CSV"],
    "Restore pinned trial": ["محفوظ تجربہ بحال کریں", "Restaurar ensayo", "استعادة التجربة المثبتة"],
    "Remove pin": ["ہٹائیں", "Quitar referencia", "إلغاء التثبيت"],
    "Replace pin": ["تجربہ تبدیل کریں", "Reemplazar referencia", "استبدال التجربة"],
    "Worked steps": ["حل کے مراحل", "Pasos", "خطوات الحل"],
    "Find a target": ["ہدف تلاش کریں", "Buscar objetivo", "هدف"],
    Compare: ["موازنہ", "Comparar", "مقارنة"],
    Measurements: ["پیمائشیں", "Mediciones", "القياسات"],
    "Pin current trial": ["تجربہ محفوظ کریں", "Fijar ensayo", "تثبيت التجربة"],
    "Export sweep CSV": ["CSV ڈاؤن لوڈ", "Exportar CSV", "تصدير CSV"],
    "Apply setting": ["لاگو کریں", "Aplicar", "تطبيق"],
    "Circuit laboratory": ["سرکٹ لیبارٹری", "Laboratorio de circuitos", "مختبر الدوائر"],
    "Open circuit lab": ["سرکٹ لیب کھولیں", "Abrir laboratorio", "افتح المختبر"],
    "New circuit": ["نیا سرکٹ", "Nuevo circuito", "دائرة جديدة"],
    "Live multimeter": ["ملٹی میٹر", "Multímetro", "مقياس متعدد"],
    "Resistor": ["مزاحمت", "Resistencia", "مقاومة"],
    "Battery": ["بیٹری", "Batería", "بطارية"],
    "Wire": ["تار", "Cable", "سلك"],
    "Switch": ["سوئچ", "Interruptor", "مفتاح"],
    "Probe": ["پروب", "Sonda", "مسبار"],
    "IPv4 subnetting": ["آئی پی سب نیٹنگ", "Subredes IPv4", "شبكات IPv4 الفرعية"],
    "Lab guide": ["لیب گائیڈ", "Guía", "دليل المختبر"],
  };
  dept.forEach(([name, , col, ...t]) => (translations[name] = t));
  let translationPending = false;
  function localized(x) {
    return translations[x]?.[locale - 1] || x;
  }
  function translate() {
    if (!locale) return;
    const rtl = locale === 1 || locale === 3;
    for (let elem of document.querySelectorAll("#rail,#top,#popup,#stage20,#calc20,#controls14,.mcard")) {
      const w = document.createTreeWalker(elem, NodeFilter.SHOW_TEXT);
      let t;
      while ((t = w.nextNode())) {
        if (t.parentElement.closest("svg,textarea,option,math,code,pre")) continue;
        const s = t.data.trim(),
          newText = localized(s);
        if (s && s !== newText) {
          t.data = t.data.replace(s, newText);
          t.parentElement.dir = rtl ? "rtl" : "ltr";
          t.parentElement.lang = ["en", "ur", "es", "ar"][locale];
        }
      }
      for (const e of elem.querySelectorAll("[title],[aria-label]"))
        for (let a of ["title", "aria-label"])
          if (e.hasAttribute(a)) e.setAttribute(a, localized(e.getAttribute(a)));
    }
  }
  const b = (id, label, cls = "", title = "") =>
    '<button type="button" data-op="' +
    esc(id) +
    '" class="mvb ' +
    cls +
    '" ' +
    (title ? 'title="' + esc(title) + '" aria-label="' + esc(title) + '"' : "") +
    ">" +
    label +
    "</button>";
  const link = (id, label, cls = "") => A.btn("go:" + id, label, "", cls);
  const navLink = (id, title, icon) => A.btn("go:" + id, title, icon, A.state().key === id ? "selected" : "");
  const header = (eyebrow, title, sub = "") =>
    '<div class="section20"><div><div class="over20">' +
    eyebrow +
    "</div><h1>" +
    title +
    "</h1><p>" +
    sub +
    "</p></div></div>";
  const model = (l, view = {}, mini = true) => Scene20(l, l.defaults, view, mini);
  function attach(api) {
    A = api;
    locale = +A.read("locale", 0);
    if (![1, 2, 3].includes(locale)) locale = 0;
    grades = A.read("mastery23", {});
    plan = +A.read("plan20", 7);
    if (!dept[plan]) plan = 7;
    const register = (key, name, guide, priv = true) => {
      A.reg(
        key,
        name,
        A.graphGroup,
        () => {},
        guide,
        "نتیجہ دیکھنے کے لیے ایک وقت میں صرف ایک قدر تبدیل کریں۔",
      );
      Object.assign(A.labs[key], { modern: true, private: priv });
    };
    register("departments", "Engineering labs", "Choose a discipline, then open an experiment.");
    register("circuit-lab","Circuit laboratory","Wire a DC network and solve Kirchhoff’s current and voltage laws.",false);
    A.labs["circuit-lab"].tags="Kirchhoff KCL KVL Ohm battery resistor multimeter switch circuit electricity voltage current wires branch engineering";
    register("subnets", "IPv4 subnetting", "Calculate a network, inspect its bits and plan subnets with VLSM.");
    Object.assign(A.labs.subnets,{tags:"IP address CIDR prefix mask broadcast computer networks host bits VLSM networking"});
    register("missions","Field challenges","Design and test solutions to practical problems.");
    register("portfolio","Portfolio","Review and export your experiment journal.");
    register("roadmap", "Learning path", "Choose a department and solve a new question at each level.");
    register("sheets", "Formula sheets", "Download the equations and the units for an entire department.");
    register("classroom", "Classroom", "Share a lab challenge and review submitted work.");
    register("account", "Account & backups", "Back up your work before switching browsers.");
    for (const l of labs) {
      register(l.id, l.title, l.note, false);
      A.labs[l.id].tags = [...dept[l.d], l.formula, l.prior, l.note, ...l.inputs.map(x=>x[0]), ...l.outputs.map(x=>x[0])].join(" ");
    }
    Courses24.install(A,register);
    Calc20.setup(A);
    Campus20.init(A, { draw: show, link, labNow, context });
    if (locale) {
      if (locale === 1 || locale === 3) $("rail").dir = "rtl";
      new MutationObserver(() => {
        if (!translationPending) {
          translationPending = true;
          requestAnimationFrame(() => {
            translate();
            translationPending = false;
          });
        }
      }).observe($("shell"), { subtree: true, childList: true });
    }
    $("work").addEventListener("click", (e) => {
      const op = e.target.closest("[data-op]")?.dataset.op;
      if (op) operate(op);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") exitFocus();
      if (e.altKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        Calc20.open();
      }
    });
  }
  function nav() {
    return (
      navLink("departments", "Engineering labs", "cube") +
      navLink("courses","Course library","book") +
      A.btn("calc20", "Calculator", "solve") +
      navLink("missions","Field challenges","bolt") +
      navLink("portfolio","Portfolio","book") +
      navLink("roadmap", "Learning path", "bars") +
      navLink("circuit-lab","Circuit laboratory","bolt") +
      navLink("subnets", "IPv4 subnetting", "graph") +
      navLink("sheets", "Formula sheets", "book") +
      navLink("classroom", "Classroom", "quiz")
    );
  }
  function bottom() {
    return A.btn("tutor20", "Study tutor", "book") + navLink("account", "Account & backups", "dash");
  }
  function tools() {
    return (
      A.btn("calc20", "<span>Calculator</span>", "solve", "calcTop", "Calculator") +
      A.tool("tutor20", "chat", "Study tutor")
    );
  }
  function command(cmd) {
    if (cmd === "calc20") {
      document.body.classList.remove("drawer");
      Calc20.open();
      return true;
    }
    if (cmd === "tutor20") {
      document.body.classList.remove("drawer");
      if(quiz&&!quiz.finished)quiz.help=true;
      Campus20.tutor();
      return true;
    }
    if (cmd === "save" && A.state().lab.private) {
      A.go("account");
      return true;
    }
    if (cmd === "export" && A.state().key==="circuit-lab") {
      circuits?.printReport();
      return true;
    }
    if (cmd === "export" && labNow()) {
      report();
      return true;
    }
    if (cmd === "lang" && A.state().lab.modern) {
      A.go("account");
      return true;
    }
    return false;
  }
  function before() {
    if (A.state().key === "departments") {
      const val = new URLSearchParams(location.hash.split("?")[1] || "").get("d");
      selection = val !== null && dept[+val] ? +val : -1;
    }
    stop();
    exitFocus();
    Calc20.close();
    current = null;
    Experience23.refresh=null;
    bench = null;
    circuits = null;
    quiz = null;
    $("work").classList.remove("platform20");
    $("work").removeAttribute("data-key");
  }
  function after() {
    const st = A.state();
    if (st.lab.private)
      for (let type of (st.lab.study24?["save","export"]:["share","save","export"]))
        $("top").querySelector("[data-do=" + type + "]").hidden = true;
    if (st.lab.modern) {
      const lang = $("top").querySelector("[data-do=lang]");
      lang.title = "Language & account";
      lang.setAttribute("aria-label", lang.title);
    }
    if (!st.lab.modern && st.key === "home") {
      const extra = document.createElement("div");
      extra.className = "mcard";
      const checked=A.read("course24",{});
      extra.innerHTML = "<h3>University courses</h3><p>"+(Curriculum24.valid(checked)?Object.values(checked).filter(x=>x.status==="passed").length:0)+" of 54 practice checks passed</p>"+link("courses","Course library","primary")+
        "<h3>Engineering progress</h3><p>" +
        labs.reduce((n, l) => n + level(l), 0) +
        " of 96 level checks completed</p>" +
        link("roadmap", "Learning path", "primary") +
        link("classroom", "Classroom");
      $("canvas14")?.prepend(extra);
    }
    const title = $("rail").querySelector(".mbrand");
    if (!title.querySelector("small")) title.insertAdjacentHTML("beforeend", "<small>24</small>");
    translate();
  }
  function show() {
    const root = $("work"),
      { key } = A.state();
    root.className = "wide platform20";
    root.innerHTML = '<div id="stage20"></div>';
    root.scrollTop = 0;
    if (A.state().lab.study24) Courses24.show(A);
    else if (key === "departments") catalog();
    else if(key==="missions") Experience23.missions(A);
    else if(key==="portfolio") Experience23.portfolio(A);
    else if (key === "roadmap"){roadmap(); Experience23.reviews(A);}
    else if (key === "circuit-lab") circuits=CircuitLab.open(A,table);
    else if (key === "subnets") Subnets.open({A,header,table});
    else if (key === "sheets") sheets();
    else if (labNow()) labpage(labNow());
    else Campus20.display(key);
    if(key==="circuit-lab")Experience23.lesson(A);
    if(key==="departments"&&selection<0)Experience23.home(A);
    if(StudyStore.shared())$("stage20").insertAdjacentHTML("afterbegin",'<div class="tag23">Disposable session · export before you leave '+link("account","Manage")+'</div>');
  }
  function choices(value) {
    return (
      '<div class="tabs20">' +
      [-1, 0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) => b("choose/" + i, i < 0 ? "All departments" : dept[i][1], i === value ? "picked20" : ""))
        .join("") +
      "</div>"
    );
  }
  function catalog() {
    const stage = $("stage20");
    stage.innerHTML =
      header(
        "MathVerse &nbsp; / &nbsp; Lab library",
        "Engineering labs",
        "Explore 32 models across 8 departments. Predict, test and review your results.",
      ) +
      (selection < 0 ? '<section class="intro24"><div><strong>University courses</strong><small>9 subjects · 54 guided topics · 18 MS extensions</small></div>'+link("courses","Explore courses →","primary")+'</section>' : "") +
      (selection < 0 ? '<section id="featured22"></section>' : "") +
      (selection === 0 ? link("circuit-lab","Circuit laboratory","primary") : "") +
      '<div class="section20"><h2>' +
      (selection < 0 ? "Departments" : localized(dept[selection][0])) +
      "</h2>" +
      (selection < 0 ? b("browse", "All 32 labs " + A.ic("next")) : b("choose/-1", "All departments")) +
      "</div>" +
      (selection < 0
        ? '<div class="deptGrid">' +
          dept
            .map(([name, label, color], d) => {
              const list = labs.filter((l) => l.d === d);
              let l = list[0],
                n = list.filter((l) => grades[l.id]?.length).length;
              return (
                '<button data-op="choose/' +
                d +
                '" class="dept20" style="--color20:' +
                color +
                '"><div class="thumb20">' +
                model(l, { zoom: 0.99 }) +
                "<span>0" +
                (d + 1) +
                '</span></div><div class="deptLabel"><strong>' +
                localized(name) +
                "</strong><div><small>4 labs" +
                (n ? " · " + n + " started" : "") +
                "</small>" +
                A.ic("next") +
                "</div></div></button>"
              );
            })
            .join("") +
          "</div>"
        : choices(selection) + cards(labs.filter((l) => l.d === selection))) +
      (selection < 0 ? '<div class="launch21">' +
          [["circuit-lab?state=%7B%22lesson%22%3Atrue%7D","5-minute lesson","Where does the current go?"],["subnets","Networking","Split an IPv4 network"],["precision","Machine learning","Compare precision and recall"]].map(([id,field,task])=>
            '<button data-do="go:'+id+'"><small>'+field+'</small><strong>'+task+'</strong></button>').join("")+'</div>' : "") +
      (selection < 0
        ? '<section class="hero20 robot22"><div class="heroCopy"><div class="over20"><i></i> Featured experiment &nbsp; / &nbsp; Robotics</div><h2>Robotic arm</h2><p>Bend the elbow. How high can you lift the gripper with the shoulder fixed at 58°?</p><label class="heroRange21" for="angle21"><span id="elbow21"></span><strong id="height21"></strong><input id="angle21" type="range" min="-98" max="-38" step="1" value="-68" aria-label="Elbow angle in degrees"></label><div>' +
          link("arm?state=%7B%22axisX%22%3A1%7D", "Open lab", "primary") +
          link("roadmap", "Learning path") +
          '</div></div><div id="hero20" aria-label="Robotic arm. Drag to rotate or use arrow keys." tabindex="0" role="group"></div><span class="orbitHint">↔ &nbsp; Drag to orbit</span></section>'
        : "") +
      '<section id="all20" class="section20"><h2>' +
      (selection < 0 ? "All experiments" : "Continue learning") +
      "</h2>" +
      link("sheets", "Formula sheets") +
      "</section>" +
      (selection < 0 ? cards(labs) : cards(labs.filter((l) => l.d === (selection + 1) % 8)));
    if ($("featured22")) CircuitLab.feature(A);
    if ($("hero20")) {
      const arm = byId.arm,
        view = { yaw: -0.59, pitch: 0.36, zoom: 1.14 };
      const paint = () => {
        const angle = +$("angle21").value, params=[58,angle,32];
        $("hero20").innerHTML = Scene20(arm, params, view, false);
        $("elbow21").textContent = "Elbow "+angle+"°";
        $("height21").textContent = "Height "+arm.run(...params)[0].toFixed(1)+" cm";
      };
      paint();
      $("angle21").oninput = () => {
        paint();
        $("stage20").querySelector(".heroCopy .primary").dataset.do = "go:arm?state=" +
          encodeURIComponent(JSON.stringify({p1:+$("angle21").value,axisX:1}));
      };
      wireOrbit($("hero20"), view, paint);
    }
  }
  function cards(items) {
    return (
      '<div class="catalogList">' +
      items
        .map(
          (l) =>
            '<button data-do="go:' +
            l.id +
            '" class="listing20" style="--color20:' +
            dept[l.d][2] +
            '"><span>' +
            dept[l.d][1] +
            "</span><strong>" +
            l.title +
            "</strong><small>" +
            l.prior +
            "</small>" +
            A.ic("next") +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function wireOrbit(el, view, paint) {
    const active = new Map();
    let dist = 0,
      frame = 0;
    const refresh = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          if (el.isConnected) paint();
        });
    };
    const zoom = (f) => (view.zoom = Math.max(0.28, Math.min(3.5, view.zoom * f)));
    const rot = (x, y) => {
      view.yaw += x;
      view.pitch = Math.max(-1.43, Math.min(1.43, view.pitch + y));
    };
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      active.set(e.pointerId, [e.clientX, e.clientY]);
      dist = 0;
    };
    el.onpointermove = (e) => {
      let q = active.get(e.pointerId);
      if (!q) return;
      active.set(e.pointerId, [e.clientX, e.clientY]);
      if (active.size > 1) {
        const [a, b] = [...active.values()],
          d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (dist) zoom(d / dist);
        dist = d;
      } else rot((e.clientX - q[0]) * 0.011, (e.clientY - q[1]) * 0.011);
      refresh();
    };
    el.onpointerup = el.onpointercancel = (e) => {
      active.delete(e.pointerId);
      dist = 0;
    };
    el.onkeydown = (e) => {
      const key = e.key;
      if (!["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft", "+", "=", "-"].includes(key)) return;
      e.preventDefault();
      rot(
        key === "ArrowLeft" ? -0.16 : key === "ArrowRight" ? 0.16 : 0,
        key === "ArrowDown" ? 0.16 : key === "ArrowUp" ? -0.16 : 0,
      );
      if (key.length === 1) zoom(key === "-" ? 0.89 : 1.12);
      refresh();
    };
    if (el.id === "scene20")
      el.onwheel = (e) => {
        e.preventDefault();
        zoom(Math.exp(-e.deltaY * 0.001));
        refresh();
      };
  }
  function level(l) {
    return grades[l.id]?.length || 0;
  }
  const levels = ["Beginner", "Intermediate", "Advanced"];
  function roadmap() {
    const list = labs.filter((l) => l.d === plan),
      done = list.reduce((t, l) => t + level(l), 0);
    let next = list.find((l) => level(l) < 3);
    $("stage20").innerHTML =
      header(
        "Personal study plan",
        "Learning path",
        "Select your department. New problems adapt to your completed challenges.",
      ) +
      choices(plan).replace(/<button[^>]*choose\/-1[^>]*>.*?<\/button>/, "") +
      '<section class="panel20"><div class="over20">' +
      localized(dept[plan][0]) +
      "</div><h2>" +
      done +
      ' of 12 challenges completed</h2><progress value="' +
      done +
      '" max="12"></progress><p>' +
      (next
        ? "Next up · " + next.title + " / " + levels[levels.findIndex((_,i)=>!grades[next.id]?.includes(i))]
        : "Path completed. Revisit any lab for a new problem.") +
      "</p>" +
      link(next?.id || list[0].id, next ? "Continue" : "Review", "primary") +
      " " +
      link("sheets", "Formula sheets") +
      " " +
      link("exam", "Foundation exams") +
      "</section>" +
      list
        .map(
          (l, i) =>
            '<div class="path20"><span>0' +
            (i + 1) +
            "</span><div><h2>" +
            l.title +
            "</h2><p>Prerequisite · " +
            l.prior +
            "</p><small>" +
            levels.map((s, i) => (grades[l.id]?.includes(i) ? "✓ " : "○ ") + localized(s)).join(" &nbsp; ") +
            "</small></div>" +
            link(l.id, "Open lab") +
            "</div>",
        )
        .join("");
  }
  function sheets() {
    let list = selection < 0 ? labs : labs.filter((l) => l.d === selection);
    $("stage20").innerHTML =
      header(
        "Reference library",
        "Formula sheets",
        "Equations, assumptions and input units for the department experiments.",
      ) +
      choices(selection) +
      '<div class="row20">' +
      b("formulas", "Download sheet", "primary") +
      b("print", "Print / PDF") +
      '</div><div class="split20">' +
      list
        .map(
          (l) =>
            '<section class="panel20"><small>' +
            localized(dept[l.d][0]) +
            "</small><h2>" +
            l.title +
            '</h2><div class="formula20">' +
            l.formula +
            "</div><p>" +
            l.inputs.map(([name, u]) => name + (u ? " (" + u + ")" : "")).join(" · ") +
            "</p><p>" +
            l.note +
            "</p>" +
            link(l.id, "Open lab") +
            "</section>",
        )
        .join("") +
      "</div>";
  }
  function labpage(l) {
    stop();
    current = l;
    const { v } = A.state();
    plan = l.d;
    A.write("plan20", plan);
    values = l.inputs.map(([name, u, init, min, max, step], i) =>
      typeof v["p" + i] === "number" && v["p" + i] >= min && v["p" + i] <= max
        ? +(min + Math.round((v["p" + i] - min) / step) * step).toFixed(8)
        : init,
    );
    cam = {
      yaw: Number.isFinite(v.yaw) ? v.yaw : -0.53,
      pitch: Number.isFinite(v.pitch) ? v.pitch : 0.36,
      zoom: Math.min(3, Math.max(0.3, +v.zoom || 1)),
    };
    const list = labs.filter((t) => t.d === l.d);
    const next = list[(list.indexOf(l) + 1) % list.length];
    $("stage20").innerHTML =
      '<div class="row20">' +
      b("choose/" + l.d, "‹ &nbsp; " + localized(dept[l.d][0])) +
      link("roadmap", "Learning path") +
      b("report", "Lab report " + A.ic("download")) +
      "</div>" +
      '<div class="labgrid20"><div class="labmain20"><section class="labview20"><div class="viewcap20"><i></i> <strong>' +
      l.title +
      '</strong><small>3D model</small></div><div id="scene20" role="group" tabindex="0" aria-label="Drag or use arrow keys to orbit the 3D model. Plus and minus zoom."></div><div class="viewfoot20"><small>Drag to orbit · Pinch to zoom</small>' +
      b("out", "−", "", "Zoom out") +
      b("in", "+", "", "Zoom in") +
      b("camera", A.ic("reset"), "", "Reset camera") +
      b("focus", A.ic("focus"), "", "Full screen") +
      '</div></section><div id="meters20" class="metrics14"></div></div>' +
      '<section class="panel20 control20"><div class="section20"><h2>Parameters</h2>' +
      b("reset", "Reset") +
      "</div>" +
      l.inputs
        .map(
          ([n, u, d, min, max, step], i) =>
            '<div class="param20"><label for="pn' +
            i +
            '">' +
            n +
            " <small>" +
            u +
            '</small></label><input type="number" min="' +
            min +
            '" max="' +
            max +
            '" step="' +
            step +
            '" id="pn' +
            i +
            '"><input aria-label="' +
            n +
            ' slider" type="range" id="pr' +
            i +
            '" min="' +
            min +
            '" max="' +
            max +
            '" step="' +
            step +
            '"></div>',
        )
        .join("") +
      '<div class="row20">' +
      b("sweep", A.ic("play") + " Play", "primary") +
      b("record", "Record trial") +
      '</div><p id="sweepLabel21"></p>' +
      b("send", "Send graph output to calculator") +
      '</section></div><div class="split20" id="bench21"></div>' +
      '<section class="panel20"><h2>Lab guide</h2><div class="formula20">' +
      l.formula +
      "</div><p>" +
      l.note +
      " The drawing is illustrative. Use the numerical results for comparisons.</p>" +
      b("tutor", "Study tutor") +
      " " +
      link("sheets", "Formula sheets") +
      "</section>" +
      '<section class="panel20"><h2>Observations</h2><div id="record20"></div><label>Prediction and conclusion<textarea rows="3" id="reflection20" maxlength="1600">' +
      esc(A.read("reflections20", {})[l.id] || "") +
      '</textarea></label><div class="row20">' +
      b("report", "Download lab report") +
      b("clearRecords", "Clear trials") +
      "</div></section>" +
      '<section class="panel20" id="quiz20"></section><div class="row20">' +
      link(next.id, "Next lab · " + next.title, "primary") +
      link("classroom", "Classroom") +
      "</div>";
    for (let i = 0; i < 3; i++) {
      const f = $("pn" + i),
        r = $("pr" + i);
      f.onchange = () => {
        stop();
        if (!f.checkValidity() || f.value === "") {
          f.value = values[i];
          A.toast("Choose " + f.min + " to " + f.max + " in steps of " + f.step);
          return;
        }
        values[i] = +f.value;
        update();
      };
      f.onkeydown = (e) => {
        if (e.key === "Enter") f.blur();
      };
      r.oninput = () => {
        stop();
        values[i] = +r.value;
        update();
      };
    }
    $("reflection20").oninput = (e) =>
      A.write("reflections20", { ...A.read("reflections20", {}), [l.id]: e.target.value });
    bench = Workbench.mount({
      lab:l, A, table, stop, get:()=>values,
      set(nextValues){ stop(); values=nextValues; update(); }
    });
    Experience23.lab(A,l,()=>values,()=>cam,()=>bench.pinned());
    wireOrbit($("scene20"), cam, paint);
    update();
    records();
    challenge(
      [0,1,2].includes(v.practice)?v.practice:Math.max(
        0,
        levels.findIndex((_, i) => !grades[l.id]?.includes(i)),
      ),
    );
  }
  function paint() {
    Object.assign(A.state().v, cam);
    $("scene20").innerHTML = Scene20(current, values, cam, A.state().lite);
    Experience23.refresh?.();
  }
  function measurements(l, params) {
    const m = l.run(...params);
    return l.outputs.map(([name, u], i) => [name, fmt(m[i]) + " " + u]);
  }
  function context() {
    const st = A.state(),
      l = labNow();
    return l
      ? [
          l.title,
          l.formula,
          l.inputs.map(([n, u], i) => n + " = " + values[i] + " " + u).join(", "),
          ...measurements(l, values).map((q) => q.join(" = ")),
          l.note,
        ].join("\n")
      : st.lab.title + "\n" + st.lab.guide + (st.key === "studio" ? "\n" + $("expr14").value : "");
  }
  function update() {
    const l = current;
    values.forEach((v, i) => {
      $("pr" + i).value = $("pn" + i).value = v;
      A.state().v["p" + i] = v;
    });
    paint();
    $("meters20").innerHTML = measurements(l, values)
      .map(([label, q]) => "<div><small>" + label + "</small><strong>" + q + "</strong></div>")
      .join("");
    bench.update();
    if(quiz&&!quiz.finished&&quiz.params.every((x,i)=>x===values[i]))quiz.help=true;
  }
  const table = (labels, rows) =>
    '<div class="table20"><table><thead><tr>' +
    labels.map((n) => "<th>" + esc(n) + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows.map((row) => "<tr>" + row.map((q) => "<td>" + esc(q) + "</td>").join("") + "</tr>").join("") +
    "</tbody></table></div>";
  function records() {
    let samples = A.read("records20", {})[current.id] || [];
    $("record20").innerHTML = samples.length
      ? table(
          [...current.inputs, ...current.outputs].map(([n, u]) => n + " " + u),
          samples.map((row) => [...row, ...current.run(...row)].map(fmt)),
        )
      : "<p>Record up to 12 settings to compare measurements here.</p>";
  }
  function report() {
    const l = current;
    stop();
    if ($("paste21").getAttribute("aria-invalid")==="true" &&
        !confirm("The readings contain an error. Download the report without them?")) return;
    const title = "MathVerse 24 · " + l.title;
    const html =
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      title +
      "</title><style>body{max-width:800px;margin:auto;padding:24px;font:15px/1.6 system-ui;color:#123}svg{width:100%;max-width:550px;display:block;margin:auto;--accent:#008578;--base:#fff;--mark21:#932278}svg:first-of-type{background:#102035}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}table{width:100%;border-collapse:collapse;font-size:12px}th,td{text-align:left;padding:5px;border-bottom:1px solid #cad7df}.table20{overflow:auto}h1{letter-spacing:-1px}h2{color:#006963} @media print{button{display:none}*{print-color-adjust:exact}}</style><body><b>MATHVERSE 23 / " +
      dept[l.d][0].toUpperCase() +
      "</b><h1>" +
      l.title +
      "</h1>" +
      new Date().toLocaleDateString() +
      " · Save as PDF with the Print command<h2>Model and sweep</h2>" +
      $("scene20").innerHTML +
      bench.report() +
      "<h2>Inputs and calculations</h2><pre>" +
      esc(context()) +
      "</pre><h2>Recorded trials</h2>" +
      $("record20").innerHTML +
      "<h2>Observation and conclusion</h2><pre>" +
      esc($("reflection20").value || "No observation recorded.") +
      "</pre><h2>Advanced exercise reflection</h2><pre>" +
      esc(A.read("explanations20", {})[l.id] || "No explanation recorded.") +
      "</pre><small>Idealized teaching model. Geometry is illustrative.</small></body></html>";
    A.download(l.id + "-lab-report.html", html, "text/html");
  }
  function challenge(d) {
    const l = current;
    const last=quiz?.d===d?quiz.result[d]:l.run(...values)[d];
    quiz=Learning23.variant(l,d,last);
    const {params,idx}=quiz;
    if(d===2){
      const [name,unit,,min,max]=l.inputs[0];
      const next=+(params[0]===max?min:max).toFixed(8);
      const changed=l.run(next,...params.slice(1))[0],initial=quiz.result[0];
      quiz.direction=Experiments.near(changed,initial)?0:Math.sign(changed-initial);
      quiz.transfer="If only "+name+" changes to "+next+" "+unit+", what happens to "+l.outputs[0][0].toLowerCase()+"?";
    }
    const labels = l.outputs[idx];
    $("quiz20").innerHTML =
      '<div class="over20">Independent / ' +
      level(l) +
      ' of 3 levels</div><h2>Check your understanding</h2><div class="tabs20">' +
      levels.map((t, i) => b("level/" + i, t, i === d ? "picked20" : "")).join("") +
      "</div><p>" +
      params.map((v, i) => l.inputs[i][0] + " = " + v + " " + l.inputs[i][1]).join(" · ") +
      "</p><label>Find " +
      labels[0].toLowerCase() +
      " " +
      (labels[1] ? "(" + labels[1] + ")" : "") +
      '<input id="guess20" placeholder="Number in the requested unit" inputmode="decimal"></label>' +
      (d === 2 ? '<label>'+esc(quiz.transfer)+'<select id="direction23"><option value="">Choose a prediction</option><option value="1">Increases</option><option value="0">Stays the same</option><option value="-1">Decreases</option></select></label><label>Explain your approach for review<textarea rows="2" maxlength="1200" id="explain20"></textarea></label><small>The number and prediction are graded. Your explanation is saved for reflection.</small>' : "") +
      '<div class="row20">' +
      b("check", "Check answer", "primary") +
      b("hint", "Hint") +
      b("fresh", "New question") +
      '</div><div id="feedback20" role="status"><small>First try without hints earns credit. Help starts a guided attempt.</small></div>';
    $("guess20").onkeydown = (e) => {
      if (e.key === "Enter") operate("check");
    };
  }
  function check() {
    const l = current,
      { params, d, idx, result } = quiz,
      expected = result[idx],
      input = $("guess20").value.trim().replace(",", "."),
      el = $("feedback20");
    if(quiz.finished)return;
    if(d===2&&!$("direction23").value){
      el.textContent="Choose how the output changes first.";
      return;
    }
    if (d === 2 && !$("explain20").value.trim()) {
      el.textContent = "Include a short explanation for your own review.";
      return;
    }
    const raw = input.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(.*)$/i);
    if (!raw) {
      el.textContent = "Enter a number. You may include its unit.";
      return;
    }
    let n = +raw[1],
      u = l.outputs[idx][1];
    if(!Number.isFinite(n)){el.textContent="Use a finite number.";return;}
    if (raw[2] && raw[2] !== u) {
      try {
        n = math.unit(n, Calc20.clean(raw[2])).toNumber(Calc20.clean(u));
      } catch {
        el.textContent = "Check the requested unit: " + u;
        return;
      }
    }
    const predictionOK=d!==2||+$("direction23").value===quiz.direction;
    const key=l.id+"/"+d, history=A.read("reviews23",{}), ok=Engineering.correct(n,expected)&&predictionOK;
    const mode=ok?(quiz.help?"guided":"independent"):"retry";
    history[key]=Learning23.schedule(history[key],mode);
    const stored=A.write("reviews23",history);
    if(ok) {
      quiz.finished=true;
      if(!quiz.help){
        grades[l.id]=[...new Set([...(grades[l.id]||[]),d])];
        A.write("mastery23",grades);
      }
      $("quiz20").querySelector(".over20").textContent="Independent · "+level(l)+" of 3 levels";
      if(d===2)A.write("explanations20",{...A.read("explanations20",{}),[l.id]:$("explain20").value.slice(0,1200)});
      el.innerHTML="<p>Correct · "+fmt(expected)+" "+u+"</p>"+
        (quiz.help?"<p>Guided practice. Try a different question without help to earn independent credit.</p>"+b("fresh","Try independently","primary"):
        "<p>Independent check passed. "+(stored?"Review "+new Date(history[key].due).toLocaleDateString():"Storage unavailable. Retry saving your work")+".</p>"+b("level/"+((d+1)%3),d===2?"Practice again":"Next level","primary"))+
        link("roadmap","View progress");
    } else {
      quiz.help=true;
      el.innerHTML="<p>"+esc(!predictionOK?"Revisit the direction of change. Hold the other two inputs fixed.":Learning23.hint(l,quiz,n))+"</p><small>Guided retry · use a new question for independent credit.</small><br>"+
        b("load","Load these values in the model")+b("fresh","New question");
    }
  }
  function stop() {
    clearInterval(tick);
    tick = 0;
    const btn = document.querySelector('[data-op="sweep"]');
    if (btn) btn.textContent = "Play";
  }
  function exitFocus() {
    document.body.classList.remove("focus20");
    if (document.fullscreenElement?.id === "stage20") document.exitFullscreen?.().catch(() => {});
  }
  function operate(op) {
    const [name, arg] = op.split("/"),
      key = A.state().key;
    if (name === "choose") {
      if (key === "roadmap") {
        plan = +arg;
        A.write("plan20", plan);
        show();
        return;
      }
      selection = +arg;
      if (key !== "sheets") A.go("departments" + (selection < 0 ? "" : "?d=" + selection));
      else show();
      return;
    }
    if (name === "browse") {
      $("all20").scrollIntoView();
      return;
    }
    if (name === "formulas") {
      A.download(
        "MathVerse-formulas.txt",
        labs
          .filter((l) => selection < 0 || l.d === selection)
          .map((l) =>
            [
              dept[l.d][0] + " / " + l.title,
              l.formula,
              l.inputs.map(([n, u]) => n + " " + u).join(" · "),
              l.note,
            ].join("\n"),
          )
          .join("\n\n"),
      );
      return;
    }
    if (name === "print") {
      window.print();
      return;
    }
    const l = current;
    if (!l) return;
    switch (name) {
      case "in":
      case "out":
        cam.zoom = Math.max(0.28, Math.min(3.5, cam.zoom * (name === "in" ? 1.17 : 0.85)));
        paint();
        break;
      case "camera":
        Object.assign(cam, { yaw: -0.53, pitch: 0.36, zoom: 1 });
        paint();
        break;
      case "focus":
        if (document.body.classList.contains("focus20")) exitFocus();
        else {
          document.body.classList.add("focus20");
          $("stage20")
            .requestFullscreen?.()
            .catch(() => {});
        }
        break;
      case "send": {
        stop();
        const unit = l.outputs[bench.y()][1].trim(),
          value = fmt(l.run(...values)[bench.y()]);
        let text = value;
        if (unit) {
          try {
            Calc20.safe(value + " " + unit);
            text += " " + unit;
          } catch {}
        }
        Calc20.open(false, text, "Basic");
        break;
      }
      case "tutor":
        if(quiz&&!quiz.finished)quiz.help=true;
      Campus20.tutor();
        break;
      case "report":
        report();
        break;
      case "reset":
        stop();
        values = l.defaults.slice();
        operate("camera");
        update();
        break;
      case "record":
      case "clearRecords": {
        const d = A.read("records20", {});
        if (name === "clearRecords" && !confirm("Clear the recorded trials for this lab?")) return;
        d[l.id] = name === "record" ? [...(d[l.id] || []), values.slice()].slice(-12) : [];
        if (A.write("records20", d)) {
          records();
          A.toast(name === "record" ? "Model trial recorded" : "Trials cleared");
        }
        break;
      }
      case "sweep":
        if (tick) {
          stop();
          return;
        }
        document.querySelector('[data-op="sweep"]').textContent = "Pause";
        tick = setInterval(() => {
          const i = bench.x();
          let [, , , lo, hi, step] = l.inputs[i];
          values[i] =
            values[i] >= hi
              ? lo
              : Math.min(hi, +(values[i] + step * Math.max(1, Math.round((hi - lo) / step / 80))).toFixed(9));
          update();
        }, 110);
        break;
      case "level":
        challenge(+arg);
        break;
      case "fresh":
        challenge(quiz.d);
        break;
      case "hint":
        if(quiz.finished)return;
        quiz.help=true;
        quiz.tries++;
        $("feedback20").textContent="Guided practice · "+(quiz.tries===1?l.note:quiz.tries===2?l.formula:"Use the worked steps below the graph, then try a fresh question.");
        if(quiz.tries>2)$("feedback20").insertAdjacentHTML("beforeend","<br>"+b("load","Load these values in the model"));
        break;
      case "load":
        quiz.help=true;
        stop();
        values = quiz.params.slice();
        update();
        $("scene20").scrollIntoView({ block: "center" });
        break;
      case "check":
        check();
        break;
    }
  }
  return {
    attach,
    before,
    after,
    nav,
    bottom,
    tools,
    command,
    show,
    localized,
    keyboard: () => Calc20.open(true),
  };
})();
