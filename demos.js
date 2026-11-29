(() => {
  "use strict";
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  document.querySelectorAll("[data-demo]").forEach(button => {
    const dialog = document.getElementById(button.dataset.demo);
    if (!dialog || typeof dialog.showModal !== "function") return;
    button.hidden = false;
    button.addEventListener("click", () => {
      dialog.showModal();
      document.body.classList.add("demo-open");
    });
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", event => {
      if (event.key !== "Tab") return;
      const focusable = [...dialog.querySelectorAll('button, a[href], input, select, [tabindex="0"]')]
        .filter(node => !node.disabled && node.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("demo-open");
      button.focus({ preventScroll: true });
    });
  });

  // Curated from the approved public portfolio. No personal inference or remote service.
  const topics = [
    { title: "About Peter", terms: ["about", "biography", "who is", "who are", "nairobi", "education", "graduate", "strathmore", "artemis"], section: "about",
      answer: "Peter is a Nairobi-based software engineer and Business Information Technology graduate from Strathmore University. His work spans software delivery and operations, including UAT, training, and production support. Artemis is his personal signature." },
    { title: "Experience", terms: ["experience", "employer", "career", "worked", "job", "stack africa", "intern", "boma"], section: "experience",
      answer: "Peter is a Junior Developer at Stack Africa (January 2024–present). He was an AI Developer and ICT Intern at Kenya Reinsurance Corporation (January–March 2026), and worked in IT Support at The Boma Hotels (January–April 2023)." },
    { title: "Skills", terms: ["skills", "stack", "technologies", "technology", "frontend", "front end", "backend", "back end", "python", "django", "laravel", "react", "cloud", "aws", "api"], section: "skills",
      answer: "Peter works with React and Vue on the frontend; Python/Django, PHP/Laravel, and REST APIs on the backend; Kotlin for Android; and SQL for data. His tooling includes AWS EC2, Linux, NGINX, Ansible, Git, and GitHub Actions." },
    { title: "Selected projects", terms: ["projects", "portfolio", "built", "build", "work", "selected"], section: "work",
      answer: "The featured projects are an asset-management platform, a customer-service AI assistant, a behavioural fraud-detection SDK in development, and Cinemania applications. Choose a project below to learn more." },
    { title: "Asset platform", terms: ["asset", "assets", "equipment", "mpesa", "m pesa", "daraja"], section: "work",
      answer: "Peter built and customized a Laravel/SQL asset platform with department scoping, maintenance scheduling, disposal approvals, M-Pesa Daraja integration, and UAT support. Deployment used AWS EC2, Ubuntu, NGINX, and Ansible. The interactive portfolio demo uses fictional data and is separate from that client platform." },
    { title: "Chatbot project", terms: ["chatbot", "assistant", "dialogflow", "conversational", "customer service", "ai"], section: "work",
      answer: "Peter designed, built, and launched a Dialogflow CX customer-service assistant in a regulated financial-services environment. This portfolio assistant is a separate guided demonstration with predefined answers; it does not use live AI or access the client system." },
    { title: "Fraud SDK", terms: ["fraud", "sdk", "security", "behavioural", "behavioral"], section: "work",
      answer: "The behavioural fraud-detection SDK is in development. It uses Kotlin and Swift to collect behavioural signals, AES-GCM encryption, and HMAC signing. Its design includes per-action scoring and PySpark stream processing; it is not presented as a completed production system." },
    { title: "Cinemania", terms: ["cinemania", "android", "mobile", "tv", "media", "desktop", "electron"], section: "work",
      answer: "Cinemania includes Android and TV applications using Kotlin, MVVM, Hilt, Room, Media3/ExoPlayer, and Firebase, with live channels and an EPG guide. A React/Electron desktop client is in progress." },
    { title: "Contact Peter", terms: ["contact", "email", "hire", "reach", "linkedin", "github", "availability", "available", "opportunities"], section: "contact",
      answer: "Email Peter at pogechi031@gmail.com, or follow the GitHub and LinkedIn links in Contact. The portfolio lists him as open to opportunities; please contact him directly to confirm availability and discuss a role or project." }
  ];
  const log = document.getElementById("chat-log");
  const suggestions = document.getElementById("chat-topics");
  const input = document.getElementById("chat-input");
  function message(text, user = false, topic) {
    const item = el("div", "chat-message" + (user ? " from-user" : ""));
    item.append(el("span", "message-label", user ? "You" : "Portfolio guide"), el("p", "", text));
    if (topic) {
      const link = el("a", "answer-link", "View " + topic.section + " →");
      link.href = "#" + topic.section;
      link.addEventListener("click", () => {
        document.getElementById("assistant-demo").close();
        // Let the close event restore launcher focus first, then move to the destination.
        requestAnimationFrame(() => {
          const heading = document.querySelector("#" + topic.section + " h2");
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
          heading.scrollIntoView({ behavior: "instant", block: "start" });
        });
      });
      item.append(link);
    }
    log.append(item);
    log.scrollTop = log.scrollHeight;
  }
  function choices(list = topics.slice(0, 4).concat(topics[8])) {
    suggestions.replaceChildren();
    list.forEach(topic => {
      const button = el("button", "topic-button", topic.title);
      button.type = "button";
      button.addEventListener("click", () => {
        message(topic.title, true);
        message(topic.answer, false, topic);
        choices(topic === topics[3] ? topics.slice(4, 8) : undefined);
        input.focus({ preventScroll: true });
      });
      suggestions.append(button);
    });
  }
  function resetChat() {
    log.replaceChildren();
    message("Hello! I can help you explore Peter’s background, skills, projects, and contact details. Choose a topic or ask a question.");
    choices();
  }
  function normalize(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }
  document.getElementById("chat-form").addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    message(question, true);
    input.value = "";
    const normalized = " " + normalize(question) + " ";
    let matches = topics.filter(topic => topic.terms.some(term => normalized.includes(" " + term + " ")));
    // Generic requests like “work” should not mask a named project or employer.
    if (matches.length > 1) matches = matches.filter(topic => topic !== topics[3]);
    if (matches.includes(topics[1]) && normalized.includes(" stack africa ")) matches = matches.filter(topic => topic !== topics[2]);
    if (matches.length === 1) {
      message(matches[0].answer, false, matches[0]);
      choices(matches[0] === topics[3] ? topics.slice(4, 8) : undefined);
    } else if (matches.length > 1) {
      message("That could cover a few topics. Which would you like to explore?");
      choices(matches);
    } else {
      message("I don’t have a prepared answer for that. I can cover Peter’s background, experience, skills, and projects. For anything else, use Contact Peter.");
      choices();
    }
  });
  document.getElementById("chat-reset").addEventListener("click", resetChat);
  resetChat();

  const initialAssets = [
    ["AST-001", "Studio laptop", "Available", ""],
    ["AST-002", "Design monitor", "Assigned", "Alex Morgan"],
    ["AST-003", "Field tablet", "Available", ""],
    ["AST-004", "Office printer", "Maintenance", ""],
    ["AST-005", "Conference camera", "Assigned", "Sam Rivera"],
    ["AST-006", "Travel laptop", "Assigned", "Jamie Chen"],
    ["AST-007", "USB-C dock", "Available", ""],
    ["AST-008", "Portable projector", "Available", ""]
  ];
  let assets;
  const search = document.getElementById("asset-search");
  const filter = document.getElementById("asset-filter");
  const list = document.getElementById("asset-list");
  const feedback = document.getElementById("asset-feedback");
  function renderAssets(announcement = "") {
    const counts = document.getElementById("asset-counts");
    counts.replaceChildren();
    ["Total", "Available", "Assigned", "Maintenance"].forEach(status => {
      const item = el("div");
      item.append(el("strong", "", String(status === "Total" ? assets.length : assets.filter(a => a.status === status).length)), el("span", "", status));
      counts.append(item);
    });
    list.replaceChildren();
    const shown = assets.filter(a => (filter.value === "all" || a.status === filter.value) && (a.id + " " + a.name).toLowerCase().includes(search.value.trim().toLowerCase()));
    feedback.textContent = (announcement ? announcement + " " : "") + shown.length + " of 8 assets shown.";
    if (!shown.length) list.append(el("p", "empty-state", "No matching assets. Try another name, asset ID, or status."));
    shown.forEach(asset => {
      const row = el("article", "asset-row");
      row.dataset.asset = asset.id;
      const info = el("div", "asset-info");
      info.append(el("span", "asset-id", asset.id), el("h3", "", asset.name), el("p", "", asset.assignee || "Unassigned"));
      const badge = el("span", "badge " + asset.status.toLowerCase(), asset.status);
      const actions = el("div", "asset-actions");
      function action(label, status, assignee = "") {
        const button = el("button", "quiet-button", label);
        button.type = "button";
        button.setAttribute("aria-label", label + " — " + asset.name);
        button.addEventListener("click", () => {
          asset.status = status;
          asset.assignee = typeof assignee === "function" ? assignee() : assignee;
          renderAssets(asset.name + " is now " + status.toLowerCase() + (asset.assignee ? " to " + asset.assignee : "") + ".");
          const next = list.querySelector('[data-asset="' + asset.id + '"] button');
          (next || filter).focus({ preventScroll: true });
        });
        actions.append(button);
      }
      if (asset.status === "Available") {
        const select = el("select");
        select.setAttribute("aria-label", "Assign " + asset.name + " to");
        ["Alex Morgan", "Sam Rivera", "Jamie Chen"].forEach(name => select.append(el("option", "", name)));
        actions.append(select);
        action("Assign", "Assigned", () => select.value);
        action("Maintenance", "Maintenance");
      } else if (asset.status === "Assigned") action("Return", "Available");
      else action("Restore", "Available");
      row.append(info, badge, actions);
      list.append(row);
    });
  }
  function resetAssets() {
    assets = initialAssets.map(([id, name, status, assignee]) => ({ id, name, status, assignee }));
    search.value = "";
    filter.value = "all";
    renderAssets("Sample workspace reset.");
  }
  search.addEventListener("input", () => renderAssets());
  filter.addEventListener("change", () => renderAssets());
  document.getElementById("asset-reset").addEventListener("click", resetAssets);
  resetAssets();
})();
