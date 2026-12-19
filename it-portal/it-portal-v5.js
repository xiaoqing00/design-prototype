// Digital Delivery Hub prototype v5. Dummy data only; nothing is sent.
(function () {
  "use strict";

  const SITE = "Digital Delivery Hub – IT Department";
  const $ = (id) => document.getElementById(id);
  const show = (el, on) => {
    el.hidden = !on;
    el.classList.toggle("sgds:hidden", !on);
  };

  // ---------- Views and routing (hash based) ----------
  // view id -> [h1 text, sidebar item to highlight]
  const VIEWS = {
    home: ["Home", "home"],
    new: ["Request a new product", "new"],
    requests: ["My requests", "requests"],
    portfolio: ["Product portfolio", "portfolio"],
    product: ["Grant eligibility checker", "portfolio"],
    agile: ["Agile delivery", "agile"],
    lowcode: ["Low-code apps", "lowcode"],
    ai: ["AI use cases", "ai"],
    approvals: ["Approvals", "approvals"],
    guides: ["Guides and standards", "guides"],
    help: ["Help and contact", "help"],
    assess: ["AI risk assessment", "ai"],
    review: ["Review AI risk assessment", "approvals"],
    env: ["Request an ODC environment", "lowcode"],
    denied: ["You do not have access to this page", "approvals"],
    reports: ["Reports", "reports"],
    admin: ["Administration", "admin"],
    notifications: ["Notifications", "notifications"],
    profile: ["Profile and settings", "profile"],
    notfound: ["Page not found", ""],
    error: ["Sorry, there is a problem with the service", ""],
  };
  const PARAMS = new URLSearchParams(location.search);
  const REVIEWER_ONLY = ["approvals", "review", "reports", "admin"];
  let viewTitle = "Home";

  function setTitle(prefix) {
    document.title = (prefix ? prefix + " – " : "") + viewTitle + " – " + SITE;
  }

  let pickedProduct = "";

  function route(moveFocus) {
    const raw = location.hash.replace(/^#/, "");
    const [name, query] = raw.split("?");
    let key = name || "home";
    if (!VIEWS[key]) {
      if (document.getElementById(key)) return; // in-page anchors such as #main are not views
      key = "notfound";
    }
    if (PARAMS.get("role") === "requester" && REVIEWER_ONLY.includes(key)) key = "denied";
    Object.keys(VIEWS).forEach((v) => show($("view-" + v), v === key));
    viewTitle = VIEWS[key][0];
    $("page-h1").textContent = viewTitle;
    setTitle("");
    $("sidebar").active = VIEWS[key][1];
    if (key === "assess") { show($("assess-form-wrap"), true); show($("assess-done"), false); show($("assess-draft-notice"), false); }
    if (key === "review") { show($("review-form-wrap"), true); show($("review-done"), false); }
    if (key === "reports") requestAnimationFrame(drawCharts);
    if (key === "env") { show($("env-form-wrap"), true); show($("env-done"), false); }
    if (key === "product") {
      const other = pickedProduct && pickedProduct !== "Grant eligibility checker";
      show($("product-sample"), !!other);
      if (other) $("product-sample-text").textContent = "In this prototype, every product opens this sample page. The details below are for Grant eligibility checker, not " + pickedProduct + ".";
      pickedProduct = "";
    }
    if (key === "new") openNew(new URLSearchParams(query || "").get("approach"));
    $("main").parentElement.scrollTop = 0;
    if (moveFocus) $("page-h1").focus();
  }

  // ---------- New request flow ----------
  const STEPS = ["The need", "Approach", "Data and risk", "Check your answers"];
  let current = 0;
  let started = false;

  function newPart(id) {
    ["new-start", "new-form", "new-done", "new-fail"].forEach((p) => show($(p), p === id));
  }

  function openNew(approach) {
    if (approach) {
      $("f-approach").value = approach;
      toggleAi();
    }
    if (!started) {
      newPart("new-start");
      setTitle("Before you start");
    } else {
      newPart("new-form");
      goToStep(current, true);
    }
  }

  const setLabel = (btn, text) => {
    btn.textContent = text;
    btn.ariaLabel = text;
    btn.setAttribute("ariaLabel", text);
  };

  function goToStep(n, keepFocus) {
    current = n;
    document.querySelectorAll(".step").forEach((fs, i) => show(fs, i === n));
    $("stepper").activeStep = n;
    const label = "Step " + (n + 1) + " of " + STEPS.length + ": " + STEPS[n];
    $("step-status").textContent = label;
    setTitle(label);
    setLabel($("btn-next"), n === STEPS.length - 1 ? "Submit request" : "Continue");
    setLabel($("btn-back"), n === 0 ? "Back to start" : "Back");
    show($("error-summary"), false);
    show($("draft-notice"), false);
    if (n === STEPS.length - 1) buildReview();
    $("main").parentElement.scrollTop = 0;
    if (!keepFocus) $("page-h1").focus();
  }

  const FIELD_TAGS = "sgds-input, sgds-textarea, sgds-select, sgds-datepicker, sgds-radio-group, sgds-checkbox-group, sgds-checkbox";

  function validateStep(step) {
    const errors = [];
    Array.from($("step-" + step).querySelectorAll(FIELD_TAGS))
      .filter((el) => !el.closest("[hidden]") && !(el.parentElement && el.parentElement.closest("sgds-checkbox-group")))
      .forEach((el) => {
        const ok = typeof el.reportValidity === "function" ? el.reportValidity() : true;
        if (!ok) errors.push(el);
      });
    const list = $("error-list");
    list.replaceChildren();
    errors.forEach((el) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + el.id;
      a.textContent = el.getAttribute("invalidFeedback") || "Check this field";
      a.addEventListener("click", (e) => {
        e.preventDefault();
        el.scrollIntoView({ block: "center" });
        el.focus();
      });
      li.appendChild(a);
      list.appendChild(li);
    });
    show($("error-summary"), errors.length > 0);
    if (errors.length) {
      setTitle("Error: Step " + (step + 1) + " of " + STEPS.length + ": " + STEPS[step]);
      $("error-summary").focus();
    }
    return errors.length === 0;
  }

  // Show the AI questions only when the AI approach is chosen
  function toggleAi() {
    const on = $("f-approach").value === "ai";
    const box = $("ai-fields");
    show(box, on);
    box.classList.toggle("sgds:flex", on);
    ["f-ai-type", "f-ai-decision"].forEach((id) => {
      if (on) $(id).setAttribute("required", "");
      else $(id).removeAttribute("required");
    });
  }

  // ---------- Review (built with textContent, never innerHTML) ----------
  const optText = (id) => {
    const el = $(id);
    if (!el || !el.value) return "Not given";
    const opt = el.querySelector('[value="' + CSS.escape(el.value) + '"]');
    return opt ? opt.textContent.trim() : el.value;
  };
  const val = (id) => ($(id) && $(id).value) || "Not given";
  const checkedLabels = (id) => {
    const boxes = Array.from($(id).querySelectorAll("sgds-checkbox")).filter((c) => c.checked);
    return boxes.length ? boxes.map((c) => c.textContent.trim()).join(", ") : "Not given";
  };

  function fillList(groupId, rows) {
    const group = $(groupId);
    group.replaceChildren();
    rows.forEach(([label, value]) => {
      const item = document.createElement("sgds-description-list");
      item.append(label);
      const data = document.createElement("span");
      data.slot = "data";
      data.textContent = value;
      item.appendChild(data);
      group.appendChild(item);
    });
  }

  function buildReview() {
    fillList("review-0", [
      ["Working name", val("f-name")],
      ["Problem", val("f-problem")],
      ["Users", checkedLabels("f-users")],
      ["People each year", optText("f-scale")],
      ["Needed by", optText("f-launch")],
      ["Business sponsor", val("f-sponsor")],
    ]);
    const approach = [["Approach", optText("f-approach")]];
    if ($("f-approach").value === "ai") {
      approach.push(["What the AI does", optText("f-ai-type")]);
      approach.push(["Decisions about people", optText("f-ai-decision")]);
    }
    approach.push(["Funding approved", optText("f-funding")]);
    fillList("review-1", approach);
    fillList("review-2", [
      ["Highest classification", optText("f-class")],
      ["Personal data", optText("f-personal")],
      ["Connects to other systems", optText("f-integrations")],
      ["Anything else", val("f-notes")],
    ]);
  }

  // ---------- Portfolio filter ----------
  function filterPortfolio() {
    const q = ($("flt-q").value || "").trim().toLowerCase();
    const ap = $("flt-approach").value || "";
    const st = $("flt-stage").value || "";
    let n = 0;
    document.querySelectorAll(".js-prod").forEach((row) => {
      const text = row.textContent.toLowerCase();
      const ok = (!q || text.includes(q)) && (!ap || row.dataset.approach === ap) && (!st || row.dataset.stage === st);
      show(row, ok);
      if (ok) n += 1;
    });
    $("result-count").textContent = n === 1 ? "Showing 1 product" : "Showing " + n + " products";
    show($("portfolio-table"), n > 0);
    show($("portfolio-empty"), n === 0);
  }


  // ---------- Single-page forms: assessment, reviewer decision, environment ----------
  function validateForm(formId, listId, boxId, extraCheck) {
    const errors = [];
    Array.from($(formId).querySelectorAll(FIELD_TAGS))
      .filter((el) => !el.closest("[hidden]") && !(el.parentElement && el.parentElement.closest("sgds-checkbox-group")))
      .forEach((el) => {
        const ok = typeof el.reportValidity === "function" ? el.reportValidity() : true;
        if (!ok) errors.push(el);
      });
    if (extraCheck) extraCheck(errors);
    const list = $(listId);
    list.replaceChildren();
    errors.forEach((el) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + el.id;
      a.textContent = el.getAttribute("invalidFeedback") || "Check this field";
      a.addEventListener("click", (e) => {
        e.preventDefault();
        el.scrollIntoView({ block: "center" });
        el.focus();
      });
      li.appendChild(a);
      list.appendChild(li);
    });
    show($(boxId), errors.length > 0);
    if (errors.length) {
      setTitle("Error");
      $(boxId).focus();
    } else setTitle("");
    return errors.length === 0;
  }

  function finish(wrapId, doneId, heading) {
    show($(wrapId), false);
    show($(doneId), true);
    $("page-h1").textContent = heading;
    viewTitle = heading;
    setTitle("");
    $("main").parentElement.scrollTop = 0;
    $("page-h1").focus();
  }

  // Likely AI risk level from the answers (the reviewer confirms the final level)
  function riskPreview() {
    const impact = $("a-impact").value;
    const oversight = $("a-oversight").value;
    const data = ($("a-data").value || "").split(",");
    const fair = $("a-fair").value;
    const box = $("risk-preview");
    if (!impact || !oversight) {
      box.title = "Risk level so far: not set";
      box.variant = "info";
      box.querySelector("sgds-icon").name = "info-circle-fill";
      $("risk-preview-text").textContent = "Answer the questions above to see the likely risk level. AI Governance confirms the final level.";
      return;
    }
    let level = "Low";
    if (impact === "medium" || data.includes("personal") || oversight === "sample") level = "Medium";
    if (impact === "high" || data.includes("sensitive") || oversight === "ai" || fair === "diff") level = "High";
    box.title = "Risk level so far: " + level.toLowerCase();
    box.variant = level === "High" ? "warning" : "info";
    box.querySelector("sgds-icon").name = level === "High" ? "exclamation-triangle-fill" : "info-circle-fill";
    $("risk-preview-text").textContent = {
      Low: "A reviewer checks your answers. No extra testing is needed.",
      Medium: "A reviewer checks your answers and your test results before you use real data.",
      High: "You need a full review, fairness testing, and a plan for officers to check results. Allow about 4 weeks.",
    }[level];
  }

  // ---------- Keep counts in step after actions ----------
  function completeTask(rowId) {
    const row = $(rowId);
    if (!row) return;
    row.remove();
    const left = document.querySelectorAll("#view-home sgds-table-row").length - 1; // minus header row
    $("kpi-waiting").textContent = String(left);
    $("kpi-waiting-note").textContent = left ? "Oldest is due " + (left === 1 ? "8 Jan 2027" : "23 Dec 2026") : "Nothing waiting";
  }
  let reviewsDone = false;
  function reviewDone() {
    if (reviewsDone) return;
    reviewsDone = true;
    const row = $("approval-case-triage");
    if (row) row.remove();
    const left = document.querySelectorAll("#view-approvals sgds-tab-panel[name='waiting'] sgds-table-row").length - 1;
    $("approvals-badge").textContent = String(left);
    document.querySelector('sgds-sidebar-item[name="approvals"] a').setAttribute("aria-label", "Approvals, " + left + " waiting for you");
    $("tab-waiting").textContent = "Waiting for you (" + left + ")";
    $("tab-waiting").setAttribute("ariaLabel", "Waiting for you, " + left + " items");
    $("done-text").textContent = "19 Dec 2026: you recorded a decision on the AI risk assessment for Case triage assistant.";
    completeTask("task-review");
  }

  // ---------- Requesters: hide links to pages they cannot open ----------
  // The server must still check the role on every request (SEC-8, SEC-12).
  function hideReviewerLinks() {
    if (PARAMS.get("role") !== "requester") return;
    REVIEWER_ONLY.forEach((v) => {
      const item = document.querySelector('sgds-sidebar-item[name="' + v + '"]');
      if (item) item.remove();
    });
    completeTask("task-review");
  }

  function initForms() {
    ["a-impact", "a-oversight", "a-data", "a-fair"].forEach((id) => $(id).addEventListener("sgds-change", riskPreview));
    $("btn-assess-draft").addEventListener("click", () => {
      show($("assess-errors"), false);
      show($("assess-draft-notice"), true);
      $("assess-draft-notice").scrollIntoView({ block: "center" });
    });
    $("btn-assess-submit").addEventListener("click", () => {
      show($("assess-draft-notice"), false);
      if (validateForm("assess-form", "assess-error-list", "assess-errors")) finish("assess-form-wrap", "assess-done", "Risk assessment sent");
    });

    $("btn-review-submit").addEventListener("click", () => {
      const needsNotes = (errors) => {
        const d = $("r-decision").value;
        const notes = ($("r-notes").value || "").trim();
        $("r-notes").invalid = false;
        if (d && d !== "approve" && !notes) {
          $("r-notes").invalid = true;
          errors.push($("r-notes"));
        }
      };
      if (!validateForm("review-form", "review-error-list", "review-errors", needsNotes)) return;
      const text = {
        approve: "You approved it at " + $("r-level").value.toLowerCase() + " risk. We have told Tan Ah Kow.",
        conditions: "You approved it with conditions at " + $("r-level").value.toLowerCase() + " risk. We have sent your conditions to Tan Ah Kow.",
        return: "You returned it for changes. We have sent your comments to Tan Ah Kow.",
      }[$("r-decision").value];
      $("review-done-text").textContent = text;
      finish("review-form-wrap", "review-done", "Decision recorded");
      reviewDone();
    });

    $("e-type").addEventListener("sgds-change", () => show($("env-prod-note"), $("e-type").value === "prod"));
    $("btn-env-submit").addEventListener("click", () => {
      if (validateForm("env-form", "env-error-list", "env-errors")) finish("env-form-wrap", "env-done", "Environment requested");
    });

    $("btn-error-retry").addEventListener("click", () => { location.hash = "#home"; });
  }

  // ---------- Session timeout (SEC-6, WCAG 2.2.1) ----------
  const IDLE_MS = 13 * 60 * 1000; // warn after 13 minutes idle
  const WARN_S = 120; // then 2 minutes to respond
  let idleTimer, countTimer, left = WARN_S, ended = false;
  const fmt = (sec) => Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");

  function armIdle() {
    clearTimeout(idleTimer);
    if (!ended) idleTimer = setTimeout(warn, IDLE_MS);
  }
  function warn() {
    left = WARN_S;
    $("timeout-count").textContent = "Time left: " + fmt(left);
    $("timeout-modal").show();
    clearInterval(countTimer);
    countTimer = setInterval(() => {
      left -= 1;
      $("timeout-count").textContent = "Time left: " + fmt(Math.max(left, 0));
      if (left <= 0) endSession();
    }, 1000);
  }
  function endSession() {
    clearInterval(countTimer);
    ended = true;
    $("timeout-title").textContent = "You have been signed out";
    $("timeout-desc").textContent = "For your security, we signed you out because you did not do anything for 15 minutes. Anything you saved is safe. Sign in again to continue.";
    show($("timeout-count"), false);
    show($("btn-stay"), false);
    show($("btn-signout-now"), false);
    show($("btn-signin-again"), true);
    setTimeout(() => $("btn-signin-again").focus(), 0);
  }
  function stay() {
    clearInterval(countTimer);
    $("timeout-modal").hide();
    armIdle();
  }
  function initTimeout() {
    ["keydown", "pointerdown", "input"].forEach((ev) =>
      document.addEventListener(ev, () => { if (!$("timeout-modal").open) armIdle(); }, true)
    );
    $("btn-stay").addEventListener("click", stay);
    $("timeout-modal").addEventListener("sgds-after-show", () => (ended ? $("btn-signin-again") : $("btn-stay")).focus());
    // Esc counts as "stay signed in"; once signed out, the dialog cannot be closed.
    $("timeout-modal").addEventListener("sgds-close", (e) => {
      if (ended) e.preventDefault();
      else stay();
    });
    armIdle();
    if (PARAMS.has("timeout")) warn();
  }


  // ---------- Reports: ECharts with the SGDS data-visualisation palette ----------
  const charts = {};
  function token(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }
  function drawCharts() {
    if (!window.echarts) return;
    const palette = [
      token("--sgds-purple-600", "#ac1cdb"),
      token("--sgds-cyan-600", "#00758d"),
      token("--sgds-green-600", "#0e7c3d"),
      token("--sgds-blue-600", "#0269d0"),
    ];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = {
      color: palette,
      animation: !still,
      // Decal patterns so series do not rely on colour alone (WCAG 1.4.1)
      aria: { enabled: true, decal: { show: true } },
      textStyle: { fontFamily: "Inter, sans-serif", fontSize: 14 },
      legend: { top: 0 },
      tooltip: { trigger: "axis" },
      grid: { left: 48, right: 16, top: 72, bottom: 48 },
    };
    const make = (id, option) => {
      option.xAxis.axisLabel = { interval: 0 };
      option.yAxis.nameGap = 20;
      option.yAxis.nameTextStyle = { align: "left" };
      if (!charts[id]) charts[id] = echarts.init($(id), null, { renderer: "svg" });
      charts[id].setOption(Object.assign({}, base, option));
      charts[id].resize();
    };
    make("chart-stage", {
      xAxis: { type: "category", data: ["Discovery", "In delivery", "Live"] },
      yAxis: { type: "value", name: "Products", min: 0 },
      series: [
        { name: "Agile", type: "bar", data: [1, 5, 11] },
        { name: "Low-code", type: "bar", data: [2, 5, 13] },
        { name: "AI", type: "bar", data: [1, 2, 3] },
      ],
    });
    make("chart-trend", {
      xAxis: { type: "category", data: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
      yAxis: { type: "value", name: "% of goals met", min: 50, max: 100 },
      series: [
        { name: "Agile teams", type: "line", data: [68, 70, 74, 73, 77, 78], symbol: "circle", symbolSize: 8 },
        { name: "Low-code teams", type: "line", data: [76, 78, 80, 83, 85, 86], symbol: "triangle", symbolSize: 10, lineStyle: { type: "dashed" } },
      ],
    });
    make("chart-ai", {
      xAxis: { type: "category", name: "2026", nameLocation: "middle", nameGap: 28, data: ["Q1", "Q2", "Q3", "Q4"] },
      yAxis: { type: "value", name: "Use cases", min: 0 },
      series: [
        { name: "Low risk", type: "bar", stack: "risk", data: [1, 2, 3, 5] },
        { name: "Medium risk", type: "bar", stack: "risk", data: [1, 1, 2, 2] },
        { name: "High risk", type: "bar", stack: "risk", data: [1, 1, 1, 2] },
      ],
    });
  }
  window.addEventListener("resize", () => Object.values(charts).forEach((c) => c.resize()));

  function exportCsv() {
    const rows = [];
    document.querySelectorAll("#view-reports sgds-table").forEach((t, i) => {
      if (i) rows.push("");
      rows.push(t.closest("section").querySelector("h2").textContent.trim());
      t.querySelectorAll("sgds-table-row").forEach((r) =>
        rows.push(Array.from(r.children).map((c) => '"' + c.textContent.trim().replace(/"/g, '""') + '"').join(","))
      );
    });
    const url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "digital-delivery-hub-report-dec-2026.csv";
    a.click();
    URL.revokeObjectURL(url);
    $("export-status").textContent = "Report downloaded as a CSV file.";
  }

  // ---------- Administration: change roles ----------
  let roleButton = null;
  function openRoles(btn) {
    roleButton = btn;
    const user = btn.dataset.user;
    $("role-title").textContent = "Change roles for " + user;
    const cell = btn.closest("sgds-table-row").children[2];
    const current = Array.from(cell.querySelectorAll("sgds-badge")).map((b) => b.textContent.trim());
    $("role-boxes").querySelectorAll("sgds-checkbox").forEach((c) => { c.checked = current.includes(c.value); });
    $("role-modal").show();
  }
  function saveRoles() {
    const picked = Array.from($("role-boxes").querySelectorAll("sgds-checkbox")).filter((c) => c.checked).map((c) => c.value);
    if (!picked.length) {
      $("role-boxes").invalid = true;
      $("role-boxes").reportValidity && $("role-boxes").reportValidity();
      return;
    }
    const cell = roleButton.closest("sgds-table-row").children[2];
    const wrap = document.createElement("div");
    wrap.className = "sgds:flex sgds:flex-wrap sgds:gap-component-xs";
    picked.forEach((r) => {
      const b = document.createElement("sgds-badge");
      b.setAttribute("variant", "neutral");
      b.setAttribute("outlined", "");
      b.textContent = r;
      wrap.appendChild(b);
    });
    cell.replaceChildren(wrap);
    $("admin-status-text").textContent = roleButton.dataset.user + " now has these roles: " + picked.join(", ") + ".";
    show($("admin-status"), true);
    $("role-modal").hide();
  }

  // ---------- Notifications and profile ----------
  function markAllRead() {
    document.querySelectorAll(".js-unread").forEach((b) => b.remove());
    $("notif-status").textContent = "No unread notifications";
    const badge = $("notif-badge");
    if (badge) badge.remove();
    const link = document.querySelector('sgds-sidebar-item[name="notifications"] a');
    if (link) link.setAttribute("aria-label", "Notifications");
    document.querySelectorAll('sgds-dropdown-item a[href="#notifications"]').forEach((a) => {
      a.textContent = "Notifications";
      a.closest("sgds-dropdown-item").setAttribute("ariaLabel", "Notifications");
    });
    $("btn-mark-read").disabled = true;
  }

  function initV3() {
    $("btn-export").addEventListener("click", exportCsv);
    document.querySelectorAll(".js-role").forEach((b) => b.addEventListener("click", () => openRoles(b)));
    $("btn-role-save").addEventListener("click", saveRoles);
    $("btn-role-cancel").addEventListener("click", () => $("role-modal").hide());
    $("role-modal").addEventListener("sgds-after-show", () => {
      const first = $("role-boxes").querySelector("sgds-checkbox");
      if (first) first.focus();
    });
    $("role-modal").addEventListener("sgds-after-hide", () => { if (roleButton) roleButton.focus(); });
    $("btn-mark-read").addEventListener("click", markAllRead);
    $("btn-profile-save").addEventListener("click", () => {
      show($("profile-saved"), true);
      $("profile-saved").scrollIntoView({ block: "center" });
    });
  }

  let debounce;
  function init() {
    initForms();
    initV3();
    initTimeout();
    hideReviewerLinks();
    // Small screens: the sidebar becomes an overlay, opened from the Portal menu button
    const sb = $("sidebar");
    if (window.matchMedia("(max-width: 767px)").matches) {
      sb.variant = "overlay";
      sb.scrim = true;
      sb.collapsed = true;
      $("btn-menu").addEventListener("click", () => sb.toggleCollapsed());
      // Close the overlay after choosing a page
      sb.addEventListener("sgds-select", () => { if (!sb.collapsed) sb.toggleCollapsed(); });
      // One menu on small screens: the top bar keeps only the logo, and every link
      // (Guides, Help, account links and Sign out) is in the Portal menu.
      const nav = $("mainnav");
      nav.expand = "always";
      nav.querySelectorAll("sgds-mainnav-item").forEach((i) => show(i, false));
    }

    window.addEventListener("hashchange", () => route(true));
    route(false);

    $("btn-start").addEventListener("click", () => {
      started = true;
      newPart("new-form");
      goToStep(0);
    });

    $("btn-next").addEventListener("click", () => {
      if (!validateStep(current)) return;
      if (current < STEPS.length - 1) {
        goToStep(current + 1);
      } else if (PARAMS.has("fail")) {
        newPart("new-fail");
        setTitle("Error: Request not sent");
        $("page-h1").focus();
      } else {
        started = false;
        newPart("new-done");
        $("page-h1").textContent = "Request submitted";
        viewTitle = "Request submitted";
        setTitle("");
        $("page-h1").focus();
      }
    });

    $("btn-back").addEventListener("click", () => {
      if (current === 0) {
        newPart("new-start");
        setTitle("Before you start");
        $("page-h1").focus();
      } else goToStep(current - 1);
    });

    $("btn-draft").addEventListener("click", () => {
      show($("error-summary"), false);
      show($("draft-notice"), true);
    });

    $("btn-retry").addEventListener("click", () => {
      started = false;
      newPart("new-done");
      $("page-h1").textContent = "Request submitted";
      viewTitle = "Request submitted";
      setTitle("");
      $("page-h1").focus();
    });

    document.querySelectorAll(".js-edit").forEach((b) =>
      b.addEventListener("click", () => goToStep(Number(b.dataset.step)))
    );
    $("f-approach").addEventListener("sgds-change", toggleAi);

    $("flt-q").addEventListener("sgds-input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(filterPortfolio, 250);
    });
    $("flt-approach").addEventListener("sgds-change", filterPortfolio);
    $("flt-stage").addEventListener("sgds-change", filterPortfolio);
    $("btn-clear").addEventListener("click", () => {
      $("flt-q").value = "";
      $("flt-approach").value = "";
      $("flt-stage").value = "";
      filterPortfolio();
      $("flt-q").focus();
    });

    document.querySelectorAll(".js-prod-link").forEach((a) =>
      a.addEventListener("click", () => { pickedProduct = a.textContent.trim(); })
    );

    $("btn-accept").addEventListener("click", () => {
      $("accept-status").textContent = "You accepted the sprint 6 review on 19 December 2026. The team has been told.";
      $("btn-accept").disabled = true;
      completeTask("task-sprint");
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
