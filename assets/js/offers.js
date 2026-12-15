/* Shows the public Google Sheet filled by the Apps Script on /offers/.
   The sheet content comes from emails, so it is only ever inserted as text. */
(function () {
  const root = document.getElementById("offers");
  if (!root) return;
  const status = document.getElementById("offers-status");
  const list = document.getElementById("offers-list");
  const search = document.getElementById("offers-search");
  const types = document.getElementById("offers-types");
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" }).format(new Date());

  let rows = [];
  let view = location.hash === "#seminars" ? "seminars" : "offers";
  let type = "";

  function parseCsv(text) {
    const lines = [];
    let line = [];
    let cell = "";
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c !== '"') cell += c;
        else if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = false;
      } else if (c === '"') quoted = true;
      else if (c === ",") {
        line.push(cell);
        cell = "";
      } else if (c === "\n") {
        line.push(cell);
        lines.push(line);
        line = [];
        cell = "";
      } else if (c !== "\r") cell += c;
    }
    if (cell || line.length) {
      line.push(cell);
      lines.push(line);
    }
    const header = lines.shift() || [];
    return lines.map((l) => Object.fromEntries(header.map((h, i) => [h, (l[i] || "").trim()])));
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function day(iso, withWeekday) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
    const options = { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" };
    if (withWeekday) options.weekday = "short";
    return new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", options);
  }

  function addLink(parent, label, url) {
    if (!/^(https:\/\/|mailto:)/i.test(url)) return;
    const a = el("a", "", label);
    a.href = url;
    if (!url.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer nofollow";
    }
    parent.append(a);
  }

  function card(r) {
    const seminar = r.type === "seminar";
    const node = el("article", "offer");

    const top = el("div", "offer-top");
    if (seminar) top.append(el("strong", "", [day(r.event_date, true) || "Date not given", r.event_time].filter(Boolean).join(", ")));
    else {
      top.append(el("span", "", r.type === "phd" ? "PhD" : "Internship"));
      top.append(r.deadline ? el("strong", "", "Apply by " + day(r.deadline)) : el("span", "", "No deadline given"));
    }
    node.append(top, el("h2", "", r.title));

    const where = [r.speaker, r.organisation, r.location].filter(Boolean).join(" · ");
    if (where) node.append(el("p", "offer-where", where));
    const facts = [
      ["Start", r.start],
      ["Duration", r.duration],
      ["Pay", r.pay],
    ].filter((f) => f[1]);
    if (!seminar && facts.length) node.append(el("p", "offer-facts", facts.map((f) => f[0] + ": " + f[1]).join(" · ")));
    if (r.summary) node.append(el("p", "offer-summary", r.summary));

    const links = el("div", "offer-links");
    if (r.link) addLink(links, seminar ? "Seminar page" : "Offer page", r.link);
    if (r.pdf) addLink(links, "PDF", r.pdf);
    if (/^[\w.+'-]+@[\w.-]+$/.test(r.contact_email)) {
      addLink(links, (r.contact_name ? r.contact_name + ", " : "") + r.contact_email, "mailto:" + r.contact_email);
    } else if (r.contact_name) links.append(el("span", "", "Contact: " + r.contact_name));
    if (links.childNodes.length) node.append(links);
    return node;
  }

  function plain(s) {
    return s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
  }

  function render() {
    root.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
    root.querySelectorAll("[data-type]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.type === type));
    types.style.display = view === "offers" ? "" : "none";

    const words = plain(search.value).split(/\s+/).filter(Boolean);
    const inView = rows.filter((r) => (view === "seminars" ? r.type === "seminar" : r.type !== "seminar" && (!type || r.type === type)));
    const shown = inView.filter((r) => {
      const text = plain([r.title, r.organisation, r.location, r.speaker, r.summary].join(" "));
      return words.every((w) => text.includes(w));
    });
    if (view === "seminars") shown.sort((a, b) => ((a.event_date || "9") + a.event_time < (b.event_date || "9") + b.event_time ? -1 : 1));
    else shown.sort((a, b) => b.received.localeCompare(a.received));

    list.replaceChildren(...shown.map(card));
    status.textContent = shown.length ? "" : inView.length ? "Nothing matches your search." : "Nothing here at the moment.";
    status.style.display = shown.length ? "none" : "";
  }

  root.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if ("view" in button.dataset) {
      view = button.dataset.view;
      history.replaceState(null, "", view === "seminars" ? "#seminars" : location.pathname);
    } else type = button.dataset.type;
    render();
  });
  search.addEventListener("input", render);

  const id = root.dataset.sheet.trim();
  if (!id) {
    status.textContent = "The sheet ID is missing in offers.html.";
    return;
  }
  fetch("https://docs.google.com/spreadsheets/d/" + encodeURIComponent(id) + "/gviz/tq?tqx=out:csv&headers=1&sheet=offers", { cache: "no-store" })
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    })
    .then((text) => {
      rows = parseCsv(text).filter((r) => r.title && r.expires >= today);
      render();
    })
    .catch(() => {
      status.textContent = "The offers could not be loaded. Please try again later.";
    });
})();
