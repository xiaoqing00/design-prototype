// Digital Delivery Hub prototype. Dummy data only; nothing is sent.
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
  };
  let viewTitle = "Home";

  function setTitle(prefix) {
    document.title = (prefix ? prefix + " – " : "") + viewTitle + " – " + SITE;
  }

  function route(moveFocus) {
    const raw = location.hash.replace(/^#/, "");
    const [name, query] = raw.split("?");
    const key = name || "home";
    if (!VIEWS[key]) return; // in-page anchors such as #main are not views
    Object.keys(VIEWS).forEach((v) => show($("view-" + v), v === key));
    viewTitle = VIEWS[key][0];
    $("page-h1").textContent = viewTitle;
    setTitle("");
    $("sidebar").active = VIEWS[key][1];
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

  const FIELD_TAGS = "sgds-input, sgds-textarea, sgds-select, sgds-radio-group, sgds-checkbox-group, sgds-checkbox";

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

  let debounce;
  function init() {
    // Small screens: the sidebar becomes an overlay, opened from the Portal menu button
    const sb = $("sidebar");
    if (window.matchMedia("(max-width: 767px)").matches) {
      sb.variant = "overlay";
      sb.scrim = true;
      sb.collapsed = true;
      $("btn-menu").addEventListener("click", () => sb.toggleCollapsed());
      // Close the overlay after choosing a page
      sb.addEventListener("sgds-select", () => { if (!sb.collapsed) sb.toggleCollapsed(); });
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
      } else if (new URLSearchParams(location.search).has("fail")) {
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

    $("btn-accept").addEventListener("click", () => {
      $("accept-status").textContent = "You accepted the sprint 6 review on 19 December 2026. The team has been told.";
      $("btn-accept").disabled = true;
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
