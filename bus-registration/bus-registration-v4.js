// Bus and driver registration prototype. Dummy data only; nothing is sent.
(function () {
  "use strict";

  const SERVICE = "Register a bus and driver – Agency name";
  const STEPS = ["Bus details", "Driver details", "Documents", "Check your answers"];
  let current = 0;

  const $ = (id) => document.getElementById(id);
  const show = (el, on) => {
    el.hidden = !on;
    el.classList.toggle("sgds:hidden", !on);
  };

  const setLabel = (btn, text) => {
    btn.textContent = text;
    btn.ariaLabel = text;
    btn.setAttribute("ariaLabel", text);
  };

  // ---------- Views ----------
  function openView(id, title) {
    ["view-start", "view-form", "view-done", "view-fail"].forEach((v) => show($(v), v === id));
    $("page-h1").textContent = { "view-done": "Application submitted", "view-fail": "Application not submitted" }[id] || "Register a bus and driver";
    document.title = title + " – " + SERVICE;
    window.scrollTo(0, 0);
    $("page-h1").focus();
  }

  function goToStep(n) {
    current = n;
    document.querySelectorAll(".step").forEach((fs, i) => show(fs, i === n));
    $("stepper").activeStep = n;
    $("step-status").textContent = "Step " + (n + 1) + " of " + STEPS.length + ": " + STEPS[n];
    document.title = "Step " + (n + 1) + " of " + STEPS.length + ": " + STEPS[n] + " – " + SERVICE;
    setLabel($("btn-next"), n === STEPS.length - 1 ? "Submit application" : "Continue");
    setLabel($("btn-back"), n === 0 ? "Back to start" : "Back");
    show($("error-summary"), false);
    show($("draft-notice"), false);
    if (n === STEPS.length - 1) buildReview();
    window.scrollTo(0, 0);
    $("page-h1").focus();
  }

  // ---------- Validation ----------
  const FIELD_TAGS = "sgds-input, sgds-select, sgds-radio-group, sgds-datepicker, sgds-file-upload, sgds-checkbox";

  function visibleFields(step) {
    return Array.from($("step-" + step).querySelectorAll(FIELD_TAGS)).filter(
      (el) => !el.closest("[hidden]")
    );
  }

  function fieldLabel(el) {
    return el.getAttribute("label") || "Declaration";
  }

  function validateStep(step) {
    const errors = [];
    visibleFields(step).forEach((el) => {
      const ok = typeof el.reportValidity === "function" ? el.reportValidity() : true;
      if (!ok) errors.push(el);
    });
    const list = $("error-list");
    list.replaceChildren();
    errors.forEach((el) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + el.id;
      a.textContent = fieldLabel(el) + ": " + (el.getAttribute("invalidFeedback") || "Check this field");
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
      document.title = "Error: " + document.title.replace(/^Error: /, "");
      $("error-summary").focus();
    }
    return errors.length === 0;
  }

  // ---------- Relief driver toggle ----------
  function toggleRelief() {
    const on = $("f-relief").value === "yes";
    const box = $("relief-fields");
    show(box, on);
    box.classList.toggle("sgds:flex", on);
    box.querySelectorAll("sgds-input").forEach((el) => {
      if (on) el.setAttribute("required", "");
      else el.removeAttribute("required");
    });
  }

  // ---------- Review ----------
  const maskNric = (v) => (v && v.length === 9 ? v[0] + "****" + v.slice(5) : v);
  const val = (id) => {
    const el = $(id);
    return (el && el.value) || "Not given";
  };
  const fileNames = (id) => {
    const files = $(id).files || [];
    return files.length ? Array.from(files).map((f) => f.name).join(", ") : "Not uploaded";
  };
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const longDate = (v) => {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v || "");
    return m ? Number(m[1]) + " " + MONTHS[Number(m[2]) - 1] + " " + m[3] : v;
  };
  const busTypes = { single: "Single-deck bus", double: "Double-deck bus", mini: "Minibus" };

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
    fillList("review-bus", [
      ["Vehicle registration number", val("f-vrn").toUpperCase()],
      ["Chassis number", val("f-chassis").toUpperCase()],
      ["Type of bus", busTypes[$("f-type").value] || "Not given"],
      ["Make", val("f-make")],
      ["Year of manufacture", val("f-year")],
      ["Passenger seats", val("f-seats")],
      ["Company UEN", val("f-uen").toUpperCase()],
    ]);
    const driver = [
      ["Full name", val("f-name")],
      ["NRIC or FIN", maskNric(val("f-nric").toUpperCase())],
      ["Date of birth", longDate(val("f-dob"))],
      ["Mobile number", val("f-mobile").replace(/\s/g, "").replace(/^(\d{4})(\d{4})$/, "$1 $2")],
      ["Email address", val("f-email")],
      ["BDVL number", val("f-bdvl")],
      ["BDVL expiry date", longDate(val("f-bdvl-exp"))],
      ["Relief driver", $("f-relief").value === "yes" ? val("f-r-name") + " (" + maskNric(val("f-r-nric").toUpperCase()) + ")" : "None"],
    ];
    fillList("review-driver", driver);
    fillList("review-docs", [
      ["Vehicle log card", fileNames("f-logcard")],
      ["Main driver's BDVL", fileNames("f-bdvl-doc")],
      ["Motor insurance certificate", fileNames("f-insurance")],
    ]);
  }

  // ---------- Wire up ----------
  function init() {
    $("btn-start").addEventListener("click", () => {
      openView("view-form", "Step 1 of 4: Bus details");
      goToStep(0);
    });

    $("btn-next").addEventListener("click", () => {
      if (!validateStep(current)) return;
      if (current < STEPS.length - 1) {
        goToStep(current + 1);
      } else {
        if (location.hash === "#fail") openView("view-fail", "Error: Application not submitted");
        else openView("view-done", "Application submitted");
      }
    });

    $("btn-back").addEventListener("click", () => {
      if (current === 0) openView("view-start", "Before you start");
      else goToStep(current - 1);
    });

    $("btn-save").addEventListener("click", () => {
      show($("error-summary"), false);
      show($("draft-notice"), true);
    });

    document.querySelectorAll(".js-edit").forEach((b) =>
      b.addEventListener("click", () => goToStep(Number(b.dataset.step)))
    );

    $("f-relief").addEventListener("sgds-change", toggleRelief);
    $("btn-retry").addEventListener("click", () => {
      history.replaceState(null, "", location.pathname);
      openView("view-done", "Application submitted");
    });
    $("btn-print").addEventListener("click", () => window.print());
    initTimeout();
  }

  // ---------- Session timeout (SEC-6, WCAG 2.2.1) ----------
  const IDLE_MS = 13 * 60 * 1000; // warn after 13 minutes idle
  const WARN_S = 120; // then 2 minutes to respond
  let idleTimer, countTimer, left = WARN_S, ended = false;

  function fmt(sec) {
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }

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
    $("timeout-title").textContent = "You have been logged out";
    $("timeout-desc").textContent = "For your security, we logged you out because you did not do anything for 15 minutes. Your answers are saved as a draft. Log in again to continue.";
    show($("timeout-count"), false);
    show($("btn-stay"), false);
    show($("btn-logout-now"), false);
    show($("btn-login-again"), true);
    setTimeout(() => $("btn-login-again").focus(), 0);
  }

  function stay() {
    clearInterval(countTimer);
    $("timeout-modal").hide();
    armIdle();
  }

  function initTimeout() {
    ["keydown", "pointerdown", "input"].forEach((ev) =>
      document.addEventListener(ev, () => {
        if (!$("timeout-modal").open) armIdle();
      }, true)
    );
    $("btn-stay").addEventListener("click", stay);
    // Move focus into the dialog so screen readers announce the warning.
    $("timeout-modal").addEventListener("sgds-after-show", () =>
      (ended ? $("btn-login-again") : $("btn-stay")).focus()
    );
    // Esc or overlay click counts as "stay logged in"; once logged out, the dialog cannot be closed.
    $("timeout-modal").addEventListener("sgds-close", (e) => {
      if (ended) e.preventDefault();
      else stay();
    });
    armIdle();
    if (location.hash === "#timeout") warn();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
