
/* CYBERWATCH - SIMULATED SECURITY DASHBOARD */

// Sample security events
const events = [
  { id: "EVT-1001", type: "Suspicious Login", ip: "192.0.2.10", severity: "Critical", status: "Open", time: "10:42 AM" },
  { id: "EVT-1002", type: "Unusual Traffic", ip: "198.51.100.22", severity: "High", status: "Investigating", time: "10:35 AM" },
  { id: "EVT-1003", type: "Failed Authentication", ip: "203.0.113.45", severity: "Medium", status: "Open", time: "10:20 AM" },
  { id: "EVT-1004", type: "Policy Violation", ip: "192.0.2.56", severity: "Low", status: "Resolved", time: "10:10 AM" },
  { id: "EVT-1005", type: "Malware Alert", ip: "198.51.100.88", severity: "Critical", status: "Investigating", time: "09:55 AM" },
  { id: "EVT-1006", type: "Suspicious Login", ip: "203.0.113.19", severity: "High", status: "Open", time: "09:40 AM" },
  { id: "EVT-1007", type: "Data Access Alert", ip: "192.0.2.77", severity: "Medium", status: "Resolved", time: "09:25 AM" },
  { id: "EVT-1008", type: "Unusual Traffic", ip: "198.51.100.44", severity: "Low", status: "Open", time: "09:10 AM" },
  { id: "EVT-1009", type: "Malware Alert", ip: "203.0.113.67", severity: "High", status: "Investigating", time: "08:55 AM" },
  { id: "EVT-1010", type: "Failed Authentication", ip: "192.0.2.91", severity: "Medium", status: "Open", time: "08:40 AM" }
];

// Sample incident records
const incidents = [
  {
    id: "INC-201",
    title: "Suspicious Authentication Activity",
    description: "Multiple unusual authentication events detected in the sample environment.",
    severity: "Critical",
    status: "Open"
  },
  {
    id: "INC-202",
    title: "Unusual Network Traffic",
    description: "An unusual traffic pattern was recorded in the demonstration dataset.",
    severity: "High",
    status: "Investigating"
  },
  {
    id: "INC-203",
    title: "Malware Detection Alert",
    description: "A simulated endpoint security alert requires analyst review.",
    severity: "High",
    status: "Open"
  },
  {
    id: "INC-204",
    title: "Access Policy Violation",
    description: "A sample access policy violation has been marked for review.",
    severity: "Medium",
    status: "Resolved"
  }
];

// Sample IP intelligence database
const ipDatabase = {
  "192.0.2.10": {
    reputation: "Suspicious",
    country: "Example Region A",
    category: "Unusual authentication",
    risk: "Critical"
  },
  "198.51.100.22": {
    reputation: "Under Review",
    country: "Example Region B",
    category: "Unusual traffic",
    risk: "High"
  },
  "203.0.113.45": {
    reputation: "Unverified",
    country: "Example Region C",
    category: "Authentication events",
    risk: "Medium"
  }
};

// Safe demo-only IP ranges:
// 192.0.2.0/24, 198.51.100.0/24 and 203.0.113.0/24.

// HELPERS

function severityClass(value) {
  return value.toLowerCase();
}

function statusClass(value) {
  return value.toLowerCase();
}

function createSeverityTag(value) {
  return `<span class="severity-tag ${severityClass(value)}">${value}</span>`;
}

function createStatusTag(value) {
  return `<span class="status-tag ${statusClass(value)}">${value}</span>`;
}

// DATE

const dateElement = document.getElementById("currentDate");

dateElement.textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "short",
  year: "numeric"
});

// DASHBOARD EVENT TABLE

function renderOverviewEvents() {
  const tbody = document.getElementById("overviewEvents");

  tbody.innerHTML = events.slice(0, 5).map(event => `
    <tr>
      <td class="event-id">${event.id}</td>
      <td>${event.type}</td>
      <td>${event.ip}</td>
      <td>${createSeverityTag(event.severity)}</td>
      <td>${event.time}</td>
    </tr>
  `).join("");
}

// ALL EVENTS TABLE

function renderAllEvents() {
  const search = document.getElementById("eventSearch").value.toLowerCase();
  const severity = document.getElementById("severityFilter").value;

  const filtered = events.filter(event => {
    const matchesSearch =
      event.id.toLowerCase().includes(search) ||
      event.type.toLowerCase().includes(search) ||
      event.ip.includes(search);

    const matchesSeverity =
      severity === "all" || event.severity === severity;

    return matchesSearch && matchesSeverity;
  });

  const tbody = document.getElementById("allEvents");

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5">No matching sample events found.</td>
      </tr>
    `;
  } else {
    tbody.innerHTML = filtered.map(event => `
      <tr>
        <td class="event-id">${event.id}</td>
        <td>${event.type}</td>
        <td>${event.ip}</td>
        <td>${createSeverityTag(event.severity)}</td>
        <td>${createStatusTag(event.status)}</td>
      </tr>
    `).join("");
  }

  document.getElementById("eventCount").textContent =
    `Showing ${filtered.length} of ${events.length} sample events`;
}

document.getElementById("eventSearch")
  .addEventListener("input", renderAllEvents);

document.getElementById("severityFilter")
  .addEventListener("change", renderAllEvents);

// INCIDENT MANAGEMENT

function renderIncidents() {
  const container = document.getElementById("incidentList");

  container.innerHTML = incidents.map((incident, index) => `
    <article class="incident-card">
      ${createSeverityTag(incident.severity)}
      <h3>${incident.title}</h3>
      <p>${incident.description}</p>

      <div class="incident-meta">
        <small>${incident.id} · ${incident.status}</small>

        <button class="incident-action" data-index="${index}">
          ${incident.status === "Resolved" ? "Reopen" : "Resolve"}
        </button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll(".incident-action").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);

      incidents[index].status =
        incidents[index].status === "Resolved"
          ? "Open"
          : "Resolved";

      renderIncidents();
      updateIncidentStats();
    });
  });
}

function updateIncidentStats() {
  const open = incidents.filter(i => i.status !== "Resolved").length;
  const resolved = incidents.filter(i => i.status === "Resolved").length;

  document.getElementById("openIncidents").textContent = open;
  document.getElementById("resolvedCount").textContent = resolved;
}

// IP INTELLIGENCE LOOKUP

function lookupIP() {
  const input = document.getElementById("ipInput");
  const result = document.getElementById("ipResult");

  const ip = input.value.trim();

  // Basic IPv4 format validation
  const ipPattern = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

  if (!ipPattern.test(ip)) {
    result.innerHTML = `
      <div class="ip-card">
        <h4>Invalid IP format</h4>
        <p>Please enter a valid IPv4 address.</p>
      </div>
    `;
    return;
  }

  const record = ipDatabase[ip];

  if (!record) {
    result.innerHTML = `
      <div class="ip-card">
        <h4>No sample record found</h4>
        <p>This address is not included in the local demo database.
        No real-world reputation conclusion can be drawn.</p>
      </div>
    `;
    return;
  }

  result.innerHTML = `
    <div class="ip-card">
      <h4>Sample Intelligence Record</h4>

      <div class="ip-detail">
        <span>IP Address</span>
        <strong>${ip}</strong>
      </div>

      <div class="ip-detail">
        <span>Reputation</span>
        <strong>${record.reputation}</strong>
      </div>

      <div class="ip-detail">
        <span>Region</span>
        <strong>${record.country}</strong>
      </div>

      <div class="ip-detail">
        <span>Activity</span>
        <strong>${record.category}</strong>
      </div>

      <div class="ip-detail">
        <span>Sample Risk</span>
        ${createSeverityTag(record.risk)}
      </div>
    </div>
  `;
}

document.getElementById("lookupBtn")
  .addEventListener("click", lookupIP);

document.getElementById("ipInput")
  .addEventListener("keydown", event => {
    if (event.key === "Enter") lookupIP();
  });

// NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");

const pageNames = {
  overview: "Overview",
  threats: "Threat Monitoring",
  incidents: "Incidents",
  intelligence: "IP Intelligence",
  analytics: "Analytics"
};

function showSection(section) {
  const target = section === "analytics"
    ? "analyticsPage"
    : section;

  document.querySelectorAll(".page-section").forEach(page => {
    page.classList.add("hidden");
  });

  const selected = document.getElementById(target);

  if (selected) selected.classList.remove("hidden");

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.section === section
    );
  });

  document.getElementById("pageName").textContent = pageNames[section];
  document.getElementById("pageTitle").textContent =
    section === "overview"
      ? "Security Overview"
      : pageNames[section];

  if (section === "analytics" && analyticsChart) {
    analyticsChart.resize();
  }

  document.getElementById("sidebar").classList.remove("open");
}

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showSection(link.dataset.section);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.go);
  });
});

// MOBILE MENU

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// CHART CONFIGURATION

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    x: {
      grid: { color: "#22334c" },
      ticks: { color: "#8b9ab0" }
    },
    y: {
      beginAtZero: true,
      grid: { color: "#22334c" },
      ticks: { color: "#8b9ab0" }
    }
  }
};

let threatChart = null;
let analyticsChart = null;

function createCharts() {
  if (typeof Chart === "undefined") {
    console.warn("Chart.js is unavailable. Charts cannot be displayed.");
    return;
  }

  const threatCanvas = document.getElementById("threatChart");
  const analyticsCanvas = document.getElementById("analyticsChart");

  threatChart = new Chart(threatCanvas, {
    type: "line",
    data: {
      labels: ["09 AM", "10 AM", "11 AM", "12 PM", "01 PM", "02 PM", "03 PM"],
      datasets: [{
        label: "Security Events",
        data: [12, 19, 14, 28, 21, 35, 25],
        borderColor: "#4797ff",
        backgroundColor: "rgba(71,151,255,0.12)",
        fill: true,
        tension: 0.4,
        pointRadius: 3
      }]
    },
    options: chartOptions
  });

  analyticsChart = new Chart(analyticsCanvas, {
    type: "bar",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [{
        label: "Events",
        data: [45, 62, 51, 78, 58, 91, 69],
        backgroundColor: "#4797ff",
        borderRadius: 5
      }]
    },
    options: chartOptions
  });
}

// INITIALIZE

renderOverviewEvents();
renderAllEvents();
renderIncidents();
updateIncidentStats();
createCharts();

document.getElementById("criticalCount").textContent =
  events.filter(event => event.severity === "Critical").length;
