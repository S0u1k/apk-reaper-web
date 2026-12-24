/**
 * XSS-proof DOM report renderer and CSP-hardened HTML/JSON/TXT exporter.
 * Every untrusted string from scanned APKs or online APIs is rendered via textContent
 * or escaped strictly in exported HTML. Zero innerHTML with dynamic content.
 */

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSafeHttpsUrl(raw) {
  try {
    const u = new URL(String(raw));
    return u.protocol === "https:";
  } catch {
    return false;
  }
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "className") node.className = String(v);
    else if (k === "text") node.textContent = String(v);
    else node.setAttribute(k, v === true ? "" : String(v));
  }
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function makeTable(headers, rows, { linkCol = -1, copyCol = -1 } = {}) {
  if (!rows || rows.length === 0) {
    return el("p", { className: "muted-note", text: "None found." });
  }
  const wrap = el("div", { className: "table-wrap" });
  const thead = el("thead", {}, [
    el("tr", {}, headers.map((h) => el("th", { text: h }))),
  ]);
  const tbody = el("tbody");

  for (const r of rows) {
    const tr = el("tr");
    r.forEach((cell, idx) => {
      const textVal = String(cell ?? "");
      const td = el("td");
      if (idx === linkCol && isSafeHttpsUrl(textVal)) {
        td.appendChild(
          el("a", {
            href: textVal,
            target: "_blank",
            rel: "noopener noreferrer",
            text: textVal,
          })
        );
      } else if (idx === copyCol && textVal) {
        const inline = el("div", { className: "copy-cell" });
        inline.appendChild(el("code", { text: textVal }));
        const btn = el("button", {
          type: "button",
          className: "copy-btn",
          text: "Copy",
        });
        btn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(textVal);
            btn.textContent = "Copied";
            setTimeout(() => {
              btn.textContent = "Copy";
            }, 1200);
          } catch {
            btn.textContent = "Failed";
          }
        });
        inline.appendChild(btn);
        td.appendChild(inline);
      } else {
        td.textContent = textVal;
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  }

  wrap.appendChild(el("table", {}, [thead, tbody]));
  return wrap;
}

function makeSection(title, contentNode, { open = false, badge = null } = {}) {
  const details = el("details", { className: "panel detail-panel", open });
  const summary = el("summary", {}, [el("span", { text: title })]);
  if (badge !== null) {
    summary.appendChild(el("span", { className: "count-pill", text: String(badge) }));
  }
  details.appendChild(summary);
  const body = el("div", { className: "detail-body" });
  body.appendChild(contentNode);
  details.appendChild(body);
  return details;
}

function riskClass(score) {
  if (score >= 75) return "risk-critical";
  if (score >= 50) return "risk-suspicious";
  if (score >= 25) return "risk-moderate";
  return "risk-low";
}

function makeFindingsSection(findings) {
  const wrap = el("div");
  const counts = { all: findings.length, high: 0, med: 0, low: 0 };
  for (const f of findings) {
    if (f.level in counts) counts[f.level] += 1;
  }

  const filterBar = el("div", { className: "filter-bar" });
  const tableHolder = el("div");
  let active = "all";

  const renderRows = () => {
    tableHolder.textContent = "";
    const filtered =
      active === "all" ? findings : findings.filter((f) => f.level === active);
    if (filtered.length === 0) {
      tableHolder.appendChild(
        el("p", { className: "muted-note", text: "No findings in this severity filter." })
      );
      return;
    }
    const tw = el("div", { className: "table-wrap" });
    const table = el("table");
    table.appendChild(
      el("thead", {}, [
        el("tr", {}, [el("th", { text: "Level" }), el("th", { text: "Finding" })]),
      ])
    );
    const tbody = el("tbody");
    for (const f of filtered) {
      const tr = el("tr");
      const badgeClass =
        f.level === "high"
          ? "sev-high"
          : f.level === "med"
          ? "sev-med"
          : "sev-low";
      tr.appendChild(
        el("td", {}, [el("span", { className: `sev-badge ${badgeClass}`, text: f.level.toUpperCase() })])
      );
      tr.appendChild(el("td", { text: f.title }));
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    tw.appendChild(table);
    tableHolder.appendChild(tw);
  };

  for (const [key, label] of [
    ["all", `All (${counts.all})`],
    ["high", `High (${counts.high})`],
    ["med", `Med (${counts.med})`],
    ["low", `Low (${counts.low})`],
  ]) {
    const btn = el("button", {
      type: "button",
      className: `chip-btn${key === active ? " active" : ""}`,
      text: label,
    });
    btn.addEventListener("click", () => {
      active = key;
      for (const child of filterBar.children) child.classList.remove("active");
      btn.classList.add("active");
      renderRows();
    });
    filterBar.appendChild(btn);
  }

  wrap.appendChild(filterBar);
  wrap.appendChild(tableHolder);
  renderRows();
  return makeSection("Findings", wrap, { open: true, badge: findings.length });
}

function makeSearchableSection(title, headers, rows, placeholder) {
  const wrap = el("div");
  if (rows.length > 0) {
    const input = el("input", {
      type: "search",
      className: "filter-input",
      placeholder,
      autocomplete: "off",
    });
    const holder = el("div");
    const draw = (q) => {
      holder.textContent = "";
      const needle = q.trim().toLowerCase();
      const matched = needle
        ? rows.filter((r) => r.some((cell) => String(cell ?? "").toLowerCase().includes(needle)))
        : rows;
      holder.appendChild(makeTable(headers, matched));
    };
    input.addEventListener("input", () => draw(input.value));
    wrap.appendChild(input);
    wrap.appendChild(holder);
    draw("");
  } else {
    wrap.appendChild(el("p", { className: "muted-note", text: "None found." }));
  }
  return makeSection(title, wrap, { badge: rows.length });
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

function makeRiskGauge(score) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const r = 50;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - clamped / 100);

  const svg = svgEl("svg", {
    class: "gauge-svg",
    viewBox: "0 0 120 120",
    "aria-hidden": "true",
  });
  svg.appendChild(svgEl("circle", { class: "gauge-track", cx: 60, cy: 60, r }));
  svg.appendChild(
    svgEl("circle", {
      class: "gauge-arc",
      cx: 60,
      cy: 60,
      r,
      "stroke-dasharray": circ.toFixed(2),
      "stroke-dashoffset": offset.toFixed(2),
    })
  );

  return el("div", { class: "gauge-wrap" }, [
    svg,
    el("div", { class: "gauge-center" }, [
      el("span", { class: "score-value", text: String(clamped) }),
      el("span", { class: "score-denom", text: "/ 100" }),
    ]),
  ]);
}

/**
 * Renders the full report into containerElement safely using DOM APIs only.
 */
export function renderReportDom(container, R, callbacks = {}) {
  container.textContent = "";
  const cls = riskClass(R.score);

  if (callbacks.isDemo) {
    container.appendChild(
      el("div", { className: "demo-banner", role: "note" }, [
        el("div", {}, [
          el("strong", { text: "Sample Report" }),
          "Synthetic demo data for UI preview — drop a real .apk file for live analysis.",
        ]),
        el("button", {
          type: "button",
          className: "btn btn-secondary btn-xs",
          text: "Scan a Real APK",
        }),
      ])
    );
    container.lastChild.lastChild.addEventListener("click", () => callbacks.onReset?.());
  }

  const actions = el("div", { className: "report-actions" }, [
    el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      text: "Export HTML",
    }),
    el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      text: "Export JSON",
    }),
    el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      text: "Export TXT",
    }),
    el("button", {
      type: "button",
      className: "btn btn-primary btn-sm",
      text: callbacks.isDemo ? "Back to Scanner" : "New Scan",
    }),
  ]);
  actions.children[0].addEventListener("click", () => callbacks.onExport?.("html"));
  actions.children[1].addEventListener("click", () => callbacks.onExport?.("json"));
  actions.children[2].addEventListener("click", () => callbacks.onExport?.("txt"));
  actions.children[3].addEventListener("click", () => callbacks.onReset?.());
  container.appendChild(actions);

  const highCount = R.findings.filter((f) => f.level === "high").length;
  const kpis = [
    ["Findings", R.findings.length, false],
    ["High Severity", highCount, highCount > 0],
    ["Permissions", R.permissions.length, false],
    ["Code Signals", R.code_signals.length, false],
    ["Secrets", R.secrets.length, R.secrets.length > 0],
  ];

  const kpiRow = el(
    "div",
    { className: "kpi-row" },
    kpis.map(([label, val, isHigh]) =>
      el("div", { className: "kpi-item" }, [
        el("span", { className: "kpi-label", text: label }),
        el("span", {
          className: `kpi-val${isHigh ? " is-high" : ""}`,
          text: String(val),
        }),
      ])
    )
  );

  // Score hero card with radial SVG gauge
  const hero = el("div", { className: `panel score-card ${cls}` }, [
    el("div", { className: "score-hero" }, [
      makeRiskGauge(R.score),
      el("div", { className: "score-meta" }, [
        el("div", { className: "verdict-eyebrow", text: "Heuristic Risk Assessment" }),
        el("h2", { className: "verdict-title", text: R.verdict }),
        el("p", {
          className: "muted-note",
          text: "Static analysis only — not an antivirus. Analyzed locally inside your browser without uploading the APK.",
        }),
      ]),
    ]),
    kpiRow,
  ]);
  container.appendChild(hero);

  // Target metadata table
  const metaRows = [
    ["File", R.file],
    ["Size (bytes)", R.size.toLocaleString()],
    ["Package", R.package || "(unknown)"],
    ["Version", R.version_name || "(unknown)"],
    ["SDK min / target", `${R.min_sdk || "?"} / ${R.target_sdk || "?"}`],
    ["SHA-256", R.hashes.sha256],
    ["SHA-1", R.hashes.sha1],
    ["MD5", R.hashes.md5],
  ];
  container.appendChild(
    makeSection("Target Metadata & Hashes", makeTable(["Target", "Value"], metaRows, { copyCol: 1 }), {
      open: true,
    })
  );

  // Findings
  container.appendChild(makeFindingsSection(R.findings));

  // Online checks & APIs used
  const apiRows = R.apis_used.map((a) => [a.service, a.purpose, a.key, a.time, a.status]);
  container.appendChild(
    makeSection(
      "Online Checks & APIs Used",
      makeTable(["Service", "Purpose", "Key (masked)", "Time", "Status"], apiRows),
      { open: true }
    )
  );

  // AI analysis
  const ai = R.online.ai || {};
  const aiBody = el("div", {}, [
    el("p", { className: "muted-note", text: "AI output can be incomplete or wrong — verify independently." }),
    el("pre", { className: "ai-output", text: ai.text || ai.message || "Not used" }),
  ]);
  container.appendChild(makeSection("AI Analysis & Suggestions", aiBody, { open: Boolean(ai.text) }));

  // VirusTotal
  const vt = R.online.vt || {};
  const vtRows = [];
  if (vt.stats) {
    for (const [k, v] of Object.entries(vt.stats)) vtRows.push([k, v]);
  }
  for (const k of ["message", "label", "link"]) {
    if (vt[k]) vtRows.push([k, vt[k]]);
  }
  if (Array.isArray(vt.engines) && vt.engines.length > 0) {
    vtRows.push(["Flagged by", vt.engines.join(", ")]);
  }
  container.appendChild(
    makeSection("VirusTotal", makeTable(["Field", "Value"], vtRows, { linkCol: 1 }), {
      open: vt.status === "found",
    })
  );

  // MalwareBazaar
  const mb = R.online.mb || {};
  const mbRows = Object.entries(mb).map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : v]);
  container.appendChild(
    makeSection("MalwareBazaar", makeTable(["Field", "Value"], mbRows), {
      open: mb.status === "found",
    })
  );

  // Permissions (searchable)
  const permRows = R.permissions.map((p) => [p.name, p.weight, p.meaning]);
  container.appendChild(
    makeSearchableSection(
      "Permissions",
      ["Permission", "Impact (0-3)", "Meaning"],
      permRows,
      "Filter permissions..."
    )
  );

  // Components
  const compRows = R.components.map((c) => [
    c.type,
    c.name,
    String(c.exported),
    c.permission,
    (c.actions || []).join(", "),
  ]);
  container.appendChild(
    makeSearchableSection(
      "Components",
      ["Type", "Name", "Exported", "Guard", "Actions"],
      compRows,
      "Filter components..."
    )
  );

  // Code signals
  container.appendChild(
    makeSection(
      "Code Signals",
      makeTable(
        ["Signal", "Weight"],
        R.code_signals.map((s) => [s.name, s.weight])
      ),
      { badge: R.code_signals.length }
    )
  );

  // Masked secrets
  container.appendChild(
    makeSection(
      "Hard-coded Secrets (masked)",
      makeTable(
        ["Type", "Value", "File"],
        R.secrets.map((x) => [x.type, x.value, x.file])
      ),
      { badge: R.secrets.length }
    )
  );

  // Hidden payloads & native libs
  const hiddenRows = [
    ...R.embedded.map((x) => [x.file, x.type]),
    ...R.native_libs.map((n) => [n, "native lib"]),
  ];
  container.appendChild(
    makeSection(
      "Hidden Files & Native Libraries",
      makeTable(["File", "Type"], hiddenRows),
      { badge: hiddenRows.length }
    )
  );

  // Certificates
  container.appendChild(
    makeSection(
      "Certificates",
      makeTable(
        ["File", "Debug Cert", "Strings"],
        R.certs.map((c) => [c.file, String(c.debug), (c.strings || []).join(", ")])
      ),
      { badge: R.certs.length }
    )
  );

  // Hosts
  const hostRows = Object.entries(R.hosts).map(([h, c]) => [h, c]);
  container.appendChild(
    makeSearchableSection("Hosts", ["Host", "Occurrences"], hostRows, "Filter hosts...")
  );

  // URLs (strictly plain text — never clickable links to potentially malicious URLs)
  const urlRows = R.urls.map((u) => [u.url, String(u.http), String(u.raw_ip)]);
  container.appendChild(
    makeSearchableSection(
      "Extracted URLs (non-clickable for safety)",
      ["URL", "Plain HTTP", "Raw IP"],
      urlRows,
      "Filter URLs..."
    )
  );

  // Emails
  container.appendChild(
    makeSection(
      "Emails",
      makeTable(["Email"], R.emails.map((e) => [e])),
      { badge: R.emails.length }
    )
  );

  container.appendChild(
    el("p", {
      className: "muted-note footer-note",
      text: "Disclaimer: static heuristics can miss obfuscated malware and can flag safe apps. Always verify from trusted sources.",
    })
  );
}

function htmlTable(head, rows) {
  if (!rows || rows.length === 0) return "<p>None found.</p>";
  const ths = head.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
  const trs = rows
    .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
    .join("");
  return `<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
}

function htmlBox(title, body, open = false) {
  return `<details class="box"${open ? " open" : ""}><summary><b>${escapeHtml(title)}</b></summary>${body}</details>`;
}

/**
 * Generates a self-contained, CSP-hardened HTML report string.
 * Contains a strict meta Content-Security-Policy blocking all scripts inside the exported file.
 */
export function buildHtmlReport(R) {
  const on = R.online || {};
  const vt = on.vt || {};
  const mb = on.mb || {};
  const ai = on.ai || {};
  const riskCls = ["low", "mod", "sus", "crit"][Math.min(3, Math.floor(R.score / 25))];

  const vtRows = [
    ...Object.entries(vt.stats || {}),
    ...["message", "label", "link"].filter((k) => vt[k]).map((k) => [k, vt[k]]),
    ...(vt.engines?.length ? [["Flagged by", vt.engines.join(", ")]] : []),
  ];

  const parts = [
    `<div class="box hero-box"><div class="score ${riskCls}">${Number(R.score) || 0}/100</div>`,
    `<h2>${escapeHtml(R.verdict)}</h2>`,
    `<meter min="0" max="100" value="${Number(R.score) || 0}"></meter>`,
    `<p class="muted">Heuristic static-analysis result, not an antivirus.</p></div>`,
    htmlTable(
      ["Target", "Value"],
      [
        ["File", R.file],
        ["Size (bytes)", R.size],
        ["Package", R.package],
        ["Version", R.version_name],
        ["SDK min / target", `${R.min_sdk} / ${R.target_sdk}`],
        ["SHA-256", R.hashes.sha256],
        ["SHA-1", R.hashes.sha1],
        ["MD5", R.hashes.md5],
      ]
    ),
    htmlBox(
      "Findings",
      htmlTable(
        ["Level", "Finding"],
        R.findings.map((f) => [f.level, f.title])
      ),
      true
    ),
    htmlBox(
      "Online checks and APIs used",
      htmlTable(
        ["Service", "Purpose", "Key", "Time", "Status"],
        R.apis_used.map((a) => [a.service, a.purpose, a.key, a.time, a.status])
      ),
      true
    ),
    htmlBox("VirusTotal", htmlTable(["Field", "Value"], vtRows)),
    htmlBox(
      "MalwareBazaar",
      htmlTable(
        ["Field", "Value"],
        Object.entries(mb).map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : v])
      )
    ),
    htmlBox(
      "AI analysis and suggestions",
      `<p>AI output can be wrong.</p><pre>${escapeHtml(ai.text || ai.message || "Not used")}</pre>`,
      true
    ),
    htmlBox(
      "Permissions",
      htmlTable(
        ["Permission", "Impact (0-3)", "Meaning"],
        R.permissions.map((p) => [p.name, p.weight, p.meaning])
      )
    ),
    htmlBox(
      "Components",
      htmlTable(
        ["Type", "Name", "Exported", "Guard", "Actions"],
        R.components.map((c) => [c.type, c.name, c.exported, c.permission, (c.actions || []).join(", ")])
      )
    ),
    htmlBox(
      "Code signals",
      htmlTable(
        ["Signal", "Weight"],
        R.code_signals.map((c) => [c.name, c.weight])
      )
    ),
    htmlBox(
      "Secrets (masked)",
      htmlTable(
        ["Type", "Value", "File"],
        R.secrets.map((x) => [x.type, x.value, x.file])
      )
    ),
    htmlBox(
      "Hidden files and native libs",
      htmlTable(
        ["File", "Type"],
        [...R.embedded.map((x) => [x.file, x.type]), ...R.native_libs.map((n) => [n, "native lib"])]
      )
    ),
    htmlBox(
      "Certificates",
      htmlTable(
        ["File", "Debug", "Strings"],
        R.certs.map((c) => [c.file, c.debug, (c.strings || []).join(", ")])
      )
    ),
    htmlBox("Hosts", htmlTable(["Host", "URLs"], Object.entries(R.hosts))),
    htmlBox(
      "URLs",
      htmlTable(
        ["URL", "Plain HTTP", "Raw IP"],
        R.urls.map((u) => [u.url, u.http, u.raw_ip])
      )
    ),
    htmlBox("Emails", htmlTable(["Email"], R.emails.map((e) => [e]))),
    "<p class=\"muted\">Disclaimer: static heuristics can miss malware and can flag safe apps.</p>",
  ];

  const css =
    "body{margin:0;padding:28px 20px;background:#fff;color:#000;font:15px/1.5 system-ui,sans-serif}" +
    "main{max-width:980px;margin:auto}h1{display:inline-block;background:#b9ff66;padding:3px 12px;border-radius:7px;font-size:24px;margin:0 0 18px}h2{margin:6px 0 10px}" +
    ".box{background:#f3f3f3;border:1px solid #191a23;box-shadow:0 4px 0 #191a23;border-radius:24px;padding:18px 22px;margin:14px 0;overflow-x:auto}" +
    ".score{font-family:ui-monospace,monospace;font-size:48px;font-weight:700;letter-spacing:-.04em}" +
    ".score.low{color:#17804f}.score.mod{color:#9a6000}.score.sus{color:#c2410c}.score.crit{color:#b91c1c}" +
    "meter{width:100%;height:14px}.muted{color:#43444e;font-size:13.5px}" +
    "table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid rgba(25,26,35,.15);padding:9px 10px;text-align:left;vertical-align:top;overflow-wrap:anywhere}" +
    "th{color:#656774;font-family:ui-monospace,monospace;font-size:11px;text-transform:uppercase;letter-spacing:.05em}" +
    "pre{background:#191a23;color:#f3f3f3;padding:14px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.6 ui-monospace,monospace}";

  return (
    "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">" +
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none';\">" +
    "<meta name=\"referrer\" content=\"no-referrer\">" +
    `<meta name="viewport" content="width=device-width,initial-scale=1"><title>APK REAPER Report</title><style>${css}</style></head>` +
    `<body><main><h1>APK REAPER Report</h1>${parts.join("")}</main></body></html>`
  );
}

export function buildTxtReport(R) {
  const lines = [];
  const walk = (val, pad = "") => {
    if (Array.isArray(val)) {
      val.forEach((item, idx) => {
        if (item && typeof item === "object" && Object.keys(item).length > 0) {
          lines.push(`${pad}${idx + 1}:`);
          walk(item, `${pad}  `);
        } else {
          lines.push(`${pad}${idx + 1}: ${item}`);
        }
      });
    } else if (val && typeof val === "object") {
      for (const [k, x] of Object.entries(val)) {
        if (
          x &&
          typeof x === "object" &&
          (Array.isArray(x) ? x.length > 0 : Object.keys(x).length > 0)
        ) {
          lines.push(`${pad}${k}:`);
          walk(x, `${pad}  `);
        } else {
          lines.push(`${pad}${k}: ${x}`);
        }
      }
    }
  };

  const names = {
    vt: "VirusTotal",
    ai: "AI analysis and suggestions",
    mb: "MalwareBazaar",
  };
  const formatted = {};
  for (const [k, v] of Object.entries(R)) {
    if (k === "apis_used") {
      formatted["Online checks and APIs used"] = v;
    } else if (k === "online" && v && typeof v === "object") {
      const mapped = {};
      for (const [a, b] of Object.entries(v)) {
        mapped[names[a] || a] = b;
      }
      formatted[k] = mapped;
    } else {
      formatted[k] = v;
    }
  }
  walk(formatted);
  lines.push("Disclaimer: heuristic result, not an antivirus. AI output can be wrong.");
  return lines.join("\n") + "\n";
}

export function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
