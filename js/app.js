/* ==========================================================================
   MedCore Enterprise HMS — Interactive Application Controller (Vanilla JS)
   Complete implementation of all 9 pages, CRUD, sorting, pagination,
   interactive calendar, SVG medical charts, search, notifications & modals
   ========================================================================== */

let appState = loadHmsData();

const uiState = {
    currentPage: "dashboard",
    dashboardChartRange: "monthly",
    selectedPatientId: null,
    selectedDoctorId: null,
    settingsTab: "hospital",
    // Table states (search, filters, sorting, pagination)
    patients: { search: "", department: "All", status: "All", sortBy: "name", sortDir: "asc", page: 1, perPage: 5 },
    doctors: { search: "", department: "All", status: "All" },
    appointments: {
        search: "",
        doctor: "All",
        department: "All",
        status: "All",
        selectedDate: "2026-11-26",
        calYear: 2026,
        calMonth: 10, // 0-indexed (10 = November)
        sortBy: "time",
        sortDir: "asc",
        page: 1,
        perPage: 5
    },
    departments: { search: "" },
    records: { search: "", department: "All", patientId: "All", sortBy: "date", sortDir: "desc", page: 1, perPage: 4 },
    billing: { search: "", status: "All", sortBy: "date", sortDir: "desc", page: 1, perPage: 5 },
    staff: { search: "", role: "All", status: "All", sortBy: "name", sortDir: "asc", page: 1, perPage: 5 }
};

/* ==========================================================================
   SVG Medical & UI Icons
   ========================================================================== */
const ICONS = {
    dashboard: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
    patients: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    doctors: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`,
    appointments: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
    departments: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M9 9h6M12 6v6"/><path d="M9 17h6"/></svg>`,
    records: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15h6M12 12v6"/></svg>`,
    billing: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
    staff: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2M7 16h10"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    heartPulse: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    dollar: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`
};

/* ==========================================================================
   Helper Utilities
   ========================================================================== */
function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function getInitials(name) {
    if (!name) return "MD";
    const cleaned = name.replace(/^Dr\.\s*/i, "").replace(/,\s*RN|,\s*PharmD/i, "");
    const parts = cleaned.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getAvatarGradient(seed) {
    const classes = ["bg-gradient-blue", "bg-gradient-teal", "bg-gradient-purple", "bg-gradient-amber", "bg-gradient-rose"];
    let sum = 0;
    const s = String(seed || "");
    for (let i = 0; i < s.length; i++) sum += s.charCodeAt(i);
    return classes[sum % classes.length];
}

function getStatusBadgeClass(status) {
    const s = String(status || "").toLowerCase();
    if (["confirmed", "completed", "paid", "available", "active"].includes(s)) return "badge-success";
    if (["pending", "on leave", "in treatment"].includes(s)) return "badge-warning";
    if (["cancelled", "overdue", "critical", "inactive"].includes(s)) return "badge-danger";
    return "badge-info";
}

function formatCurrency(val) {
    return "$" + Number(val || 0).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div>
            <strong style="display:block;font-size:13px;">${escapeHtml(message)}</strong>
        </div>
        <button class="text-muted" style="font-size:16px;" aria-label="Dismiss">&times;</button>
    `;
    toast.querySelector("button").addEventListener("click", () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => {
        if (toast.parentNode) toast.remove();
    }, 3600);
}

function sortArray(items, sortBy, sortDir) {
    return [...items].sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];
        if (typeof valA === "number" && typeof valB === "number") {
            return sortDir === "asc" ? valA - valB : valB - valA;
        }
        valA = String(valA || "").toLowerCase();
        valB = String(valB || "").toLowerCase();
        if (valA < valB) return sortDir === "asc" ? -1 : 1;
        if (valA > valB) return sortDir === "asc" ? 1 : -1;
        return 0;
    });
}

function paginateArray(items, page, perPage) {
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * perPage;
    return {
        items: items.slice(start, start + perPage),
        total,
        totalPages,
        page: safePage,
        start: total === 0 ? 0 : start + 1,
        end: Math.min(start + perPage, total)
    };
}

function renderSortHeader(label, key, stateObj, pageKey) {
    const isCurrent = stateObj.sortBy === key;
    const arrow = isCurrent ? (stateObj.sortDir === "asc" ? "▲" : "▼") : "⇅";
    return `<th class="sortable" data-sort-page="${pageKey}" data-sort-key="${key}">
        ${escapeHtml(label)} <span class="sort-indicator">${arrow}</span>
    </th>`;
}

function renderPaginationFooter(paginated, pageKey) {
    let buttons = "";
    for (let i = 1; i <= paginated.totalPages; i++) {
        buttons += `<button class="page-btn ${i === paginated.page ? "active" : ""}" data-page-target="${pageKey}" data-page-num="${i}">${i}</button>`;
    }
    return `
        <div class="table-footer">
            <span class="text-xs text-muted">Showing <strong>${paginated.start}–${paginated.end}</strong> of <strong>${paginated.total}</strong> entries</span>
            <div class="pagination-controls">
                <button class="page-btn" data-page-target="${pageKey}" data-page-num="${paginated.page - 1}" ${paginated.page <= 1 ? "disabled" : ""}>Prev</button>
                ${buttons}
                <button class="page-btn" data-page-target="${pageKey}" data-page-num="${paginated.page + 1}" ${paginated.page >= paginated.totalPages ? "disabled" : ""}>Next</button>
            </div>
        </div>
    `;
}

/* ==========================================================================
   Initialization & Shell Updates
   ========================================================================== */
function initApp() {
    // Inject sidebar SVG icons
    document.querySelectorAll("[data-icon]").forEach(el => {
        const key = el.getAttribute("data-icon");
        if (ICONS[key]) el.innerHTML = ICONS[key];
    });

    applyTheme(appState.currentUser.theme);
    updateShellBadgesAndUser();
    bindShellEvents();
    navigateTo("dashboard");
}

function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("theme-dark");
    } else {
        document.body.classList.remove("theme-dark");
    }
}

function updateShellBadgesAndUser() {
    document.getElementById("navBadgePatients").textContent = appState.patients.length;
    const pendingOrConfirmed = appState.appointments.filter(a => a.status === "Confirmed" || a.status === "Pending").length;
    document.getElementById("navBadgeAppointments").textContent = pendingOrConfirmed;

    // User profile header
    const u = appState.currentUser;
    document.getElementById("topbarUserAvatar").textContent = getInitials(u.name);
    document.getElementById("topbarUserName").textContent = u.name;
    document.getElementById("topbarUserRole").textContent = u.role;
    document.getElementById("dropdownUserName").textContent = u.name;
    document.getElementById("dropdownUserEmail").textContent = u.email;

    renderNotificationsDropdown();
}

function renderNotificationsDropdown() {
    const unreadCount = appState.notifications.filter(n => n.unread).length;
    const badge = document.getElementById("notificationCountBadge");
    badge.textContent = unreadCount;
    badge.classList.toggle("hidden", unreadCount === 0);

    document.getElementById("notifUnreadSub").textContent = `${unreadCount} unread alert${unreadCount === 1 ? "" : "s"}`;

    const listEl = document.getElementById("notificationList");
    if (appState.notifications.length === 0) {
        listEl.innerHTML = `<div style="padding:24px;text-align:center;" class="text-muted text-sm">No notifications right now.</div>`;
        return;
    }

    listEl.innerHTML = appState.notifications.map(n => `
        <div class="notif-item ${n.unread ? "unread" : ""}" data-notif-id="${n.id}" data-notif-page="${n.targetPage}">
            ${n.unread ? `<span class="notif-dot"></span>` : `<span style="width:8px;"></span>`}
            <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;gap:8px;">
                    <strong class="text-sm">${escapeHtml(n.title)}</strong>
                    <span class="text-xs text-muted">${escapeHtml(n.time)}</span>
                </div>
                <p class="text-xs text-muted" style="margin-top:3px;">${escapeHtml(n.message)}</p>
            </div>
        </div>
    `).join("");
}

function navigateTo(page, options = {}) {
    uiState.currentPage = page;
    if (options.patientId !== undefined) uiState.selectedPatientId = options.patientId;
    if (options.doctorId !== undefined) uiState.selectedDoctorId = options.doctorId;
    if (options.settingsTab) uiState.settingsTab = options.settingsTab;

    // Update active sidebar link
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-page") === page);
    });

    const pageTitles = {
        dashboard: "Dashboard",
        patients: "Patients Management",
        doctors: "Doctors Management",
        appointments: "Appointments & Schedule",
        departments: "Hospital Departments",
        records: "Electronic Medical Records",
        billing: "Billing & Payments",
        staff: "Staff Management",
        settings: "System Settings"
    };
    document.getElementById("topbarPageTitle").textContent = pageTitles[page] || "Dashboard";

    // Close mobile sidebar if open
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("active");

    renderCurrentPage();
}

function renderCurrentPage() {
    updateShellBadgesAndUser();
    const container = document.getElementById("mainContent");
    switch (uiState.currentPage) {
        case "dashboard":
            container.innerHTML = renderDashboardPage();
            break;
        case "patients":
            container.innerHTML = renderPatientsPage();
            break;
        case "doctors":
            container.innerHTML = renderDoctorsPage();
            break;
        case "appointments":
            container.innerHTML = renderAppointmentsPage();
            break;
        case "departments":
            container.innerHTML = renderDepartmentsPage();
            break;
        case "records":
            container.innerHTML = renderMedicalRecordsPage();
            break;
        case "billing":
            container.innerHTML = renderBillingPage();
            break;
        case "staff":
            container.innerHTML = renderStaffPage();
            break;
        case "settings":
            container.innerHTML = renderSettingsPage();
            break;
        default:
            container.innerHTML = renderDashboardPage();
    }
}

/* ==========================================================================
   1. DASHBOARD PAGE
   ========================================================================== */
function renderDashboardPage() {
    const totalPatients = appState.patients.length;
    const availableDoctors = appState.doctors.filter(d => d.status === "Available").length;
    const todayStr = "2026-11-26";
    const todaysAppointments = appState.appointments.filter(a => a.date === todayStr).length;
    const totalRevenue = appState.invoices
        .filter(i => i.status === "Paid")
        .reduce((sum, inv) => sum + Number(inv.amount || 0), 0);

    const chartData = uiState.dashboardChartRange === "monthly"
        ? appState.analytics.monthlyAdmissions
        : appState.analytics.weeklyAdmissions;

    const recentAppointments = [...appState.appointments]
        .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
        .slice(0, 5);

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Executive Healthcare Overview</h2>
                <p>Real-time clinical operations, patient admissions, and hospital telemetry for ${escapeHtml(appState.hospitalInfo.name)}</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-outline" data-action="open-add-patient">
                    ${ICONS.plus} Register Patient
                </button>
                <button class="btn btn-primary" data-action="open-add-appointment">
                    ${ICONS.plus} New Appointment
                </button>
            </div>
        </div>

        <!-- KPI Summary Cards -->
        <div class="kpi-grid">
            <div class="kpi-card" data-nav-jump="patients" style="cursor:pointer;">
                <div class="kpi-info">
                    <span class="kpi-label">Total Active Patients</span>
                    <span class="kpi-value">${totalPatients}</span>
                    <span class="kpi-trend up">▲ +12.4% vs last month</span>
                </div>
                <div class="kpi-icon-box kpi-blue">${ICONS.patients}</div>
            </div>

            <div class="kpi-card" data-nav-jump="doctors" style="cursor:pointer;">
                <div class="kpi-info">
                    <span class="kpi-label">Available Doctors</span>
                    <span class="kpi-value">${availableDoctors} <span class="text-sm text-muted font-semibold">/ ${appState.doctors.length}</span></span>
                    <span class="kpi-trend neutral">● On duty across ${appState.departments.length} depts</span>
                </div>
                <div class="kpi-icon-box kpi-teal">${ICONS.doctors}</div>
            </div>

            <div class="kpi-card" data-nav-jump="appointments" style="cursor:pointer;">
                <div class="kpi-info">
                    <span class="kpi-label">Today's Appointments</span>
                    <span class="kpi-value">${todaysAppointments}</span>
                    <span class="kpi-trend up">▲ ${appState.appointments.length} total scheduled</span>
                </div>
                <div class="kpi-icon-box kpi-amber">${ICONS.appointments}</div>
            </div>

            <div class="kpi-card" data-nav-jump="billing" style="cursor:pointer;">
                <div class="kpi-info">
                    <span class="kpi-label">Total Collected Revenue</span>
                    <span class="kpi-value">${formatCurrency(totalRevenue)}</span>
                    <span class="kpi-trend up">▲ +18.2% billing efficiency</span>
                </div>
                <div class="kpi-icon-box kpi-purple">${ICONS.dollar}</div>
            </div>
        </div>

        <!-- Patient Statistics Chart & Department Overview -->
        <div class="grid-2-1">
            <div class="card">
                <div class="card-header">
                    <div>
                        <h3 class="card-title">Patient Admissions &amp; Outpatient Statistics</h3>
                        <p class="card-subtitle">Comparison of inpatient admissions vs outpatient consultations</p>
                    </div>
                    <div class="chart-header-tabs">
                        <button class="chart-tab ${uiState.dashboardChartRange === "monthly" ? "active" : ""}" data-chart-range="monthly">6 Months</button>
                        <button class="chart-tab ${uiState.dashboardChartRange === "weekly" ? "active" : ""}" data-chart-range="weekly">This Week</button>
                    </div>
                </div>
                <div class="card-body">
                    ${renderPatientStatisticsChartSVG(chartData)}
                    <div style="display:flex;justify-content:center;gap:24px;margin-top:12px;">
                        <span class="text-xs font-semibold" style="display:inline-flex;align-items:center;gap:6px;">
                            <span style="width:10px;height:10px;border-radius:3px;background:#0284c7;display:inline-block;"></span> Outpatient Visits
                        </span>
                        <span class="text-xs font-semibold" style="display:inline-flex;align-items:center;gap:6px;">
                            <span style="width:10px;height:10px;border-radius:3px;background:#0d9488;display:inline-block;"></span> Inpatient Admissions
                        </span>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div>
                        <h3 class="card-title">Department Overview</h3>
                        <p class="card-subtitle">Bed occupancy &amp; active patient distribution</p>
                    </div>
                    <button class="btn-link" data-nav-jump="departments">View All</button>
                </div>
                <div class="card-body">
                    <div class="dept-progress-list">
                        ${appState.departments.map(dept => {
                            const pct = Math.min(100, Math.round((dept.bedsOccupied / dept.bedsTotal) * 100));
                            return `
                                <div class="dept-progress-item">
                                    <div class="dept-progress-top">
                                        <span>${escapeHtml(dept.name)}</span>
                                        <span class="text-muted text-xs">${dept.bedsOccupied}/${dept.bedsTotal} beds (${pct}%)</span>
                                    </div>
                                    <div class="progress-track">
                                        <div class="progress-fill" style="width:${pct}%;background:${dept.color};"></div>
                                    </div>
                                </div>
                            `;
                        }).join("")}
                    </div>
                </div>
            </div>
        </div>

        <!-- Recent Appointments & Available On-Call Specialists -->
        <div class="grid-2-1">
            <div class="card">
                <div class="card-header">
                    <div>
                        <h3 class="card-title">Recent Appointments</h3>
                        <p class="card-subtitle">Latest scheduled consultations and clinical status updates</p>
                    </div>
                    <button class="btn btn-outline btn-sm" data-nav-jump="appointments">Manage Schedule</button>
                </div>
                <div class="table-responsive">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Department</th>
                                <th>Date &amp; Time</th>
                                <th>Status</th>
                                <th>Quick Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${recentAppointments.map(apt => `
                                <tr>
                                    <td>
                                        <div class="user-cell">
                                            <div class="avatar avatar-sm ${getAvatarGradient(apt.patientName)}">${getInitials(apt.patientName)}</div>
                                            <div class="user-cell-info">
                                                <span class="user-cell-name" data-view-patient="${apt.patientId}">${escapeHtml(apt.patientName)}</span>
                                                <span class="user-cell-sub">${escapeHtml(apt.type)}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>${escapeHtml(apt.doctorName)}</td>
                                    <td>${escapeHtml(apt.department)}</td>
                                    <td><strong>${escapeHtml(apt.date)}</strong> <span class="text-xs text-muted">${escapeHtml(apt.time)}</span></td>
                                    <td><span class="badge ${getStatusBadgeClass(apt.status)}">${escapeHtml(apt.status)}</span></td>
                                    <td>
                                        <div class="action-btns">
                                            ${apt.status !== "Completed" ? `
                                                <button class="btn btn-xs btn-teal-soft" data-apt-status="${apt.id}" data-new-status="Completed" title="Mark Completed">Complete</button>
                                            ` : `<span class="text-xs text-muted">Done</span>`}
                                        </div>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div>
                        <h3 class="card-title">Medical Specialists On-Duty</h3>
                        <p class="card-subtitle">Live availability status</p>
                    </div>
                    <button class="btn-link" data-nav-jump="doctors">Directory</button>
                </div>
                <div class="card-body" style="display:flex;flex-direction:column;gap:14px;">
                    ${appState.doctors.slice(0, 5).map(doc => `
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                            <div class="user-cell">
                                <div class="avatar avatar-md ${getAvatarGradient(doc.name)}">${getInitials(doc.name)}</div>
                                <div class="user-cell-info">
                                    <span class="user-cell-name" data-view-doctor="${doc.id}">${escapeHtml(doc.name)}</span>
                                    <span class="user-cell-sub">${escapeHtml(doc.specialty)}</span>
                                </div>
                            </div>
                            <span class="badge ${getStatusBadgeClass(doc.status)}">${escapeHtml(doc.status)}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `;
}

function renderPatientStatisticsChartSVG(data) {
    const width = 680;
    const height = 230;
    const padLeft = 42;
    const padRight = 20;
    const padTop = 20;
    const padBottom = 34;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const maxVal = Math.max(...data.map(d => Math.max(d.outpatients, d.admissions)), 100);
    const roundedMax = Math.ceil(maxVal / 100) * 100;

    let gridLines = "";
    for (let i = 0; i <= 4; i++) {
        const y = padTop + (chartH / 4) * i;
        const val = Math.round(roundedMax - (roundedMax / 4) * i);
        gridLines += `
            <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4 4"/>
            <text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${val}</text>
        `;
    }

    const groupWidth = chartW / data.length;
    const barW = Math.min(24, groupWidth * 0.28);

    const bars = data.map((d, idx) => {
        const centerX = padLeft + groupWidth * idx + groupWidth / 2;
        const outH = (d.outpatients / roundedMax) * chartH;
        const admH = (d.admissions / roundedMax) * chartH;
        const outY = padTop + chartH - outH;
        const admY = padTop + chartH - admH;

        return `
            <g>
                <rect x="${centerX - barW - 3}" y="${outY}" width="${barW}" height="${outH}" rx="5" fill="#0284c7">
                    <title>${d.label} Outpatients: ${d.outpatients}</title>
                </rect>
                <rect x="${centerX + 3}" y="${admY}" width="${barW}" height="${admH}" rx="5" fill="#0d9488">
                    <title>${d.label} Admissions: ${d.admissions}</title>
                </rect>
                <text x="${centerX}" y="${height - 10}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">${escapeHtml(d.label)}</text>
            </g>
        `;
    }).join("");

    return `
        <div class="svg-chart-container">
            <svg viewBox="0 0 ${width} ${height}" width="100%" height="100%" preserveAspectRatio="none">
                ${gridLines}
                ${bars}
            </svg>
        </div>
    `;
}

/* ==========================================================================
   2. PATIENTS MANAGEMENT PAGE (Table + Search/Filters + Patient Profile View)
   ========================================================================== */
function renderPatientsPage() {
    const st = uiState.patients;
    const depts = ["All", ...appState.departments.map(d => d.name)];
    const statuses = ["All", "In Treatment", "Outpatient", "Critical", "Completed"];

    const filtered = appState.patients.filter(p => {
        const q = st.search.trim().toLowerCase();
        const matchQ = !q ||
            p.name.toLowerCase().includes(q) ||
            p.id.toLowerCase().includes(q) ||
            p.phone.toLowerCase().includes(q) ||
            p.doctor.toLowerCase().includes(q);
        const matchDept = st.department === "All" || p.department === st.department;
        const matchStatus = st.status === "All" || p.status === st.status;
        return matchQ && matchDept && matchStatus;
    });

    const sorted = sortArray(filtered, st.sortBy, st.sortDir);
    const paginated = paginateArray(sorted, st.page, st.perPage);

    const selectedPatient = uiState.selectedPatientId
        ? appState.patients.find(p => p.id === uiState.selectedPatientId)
        : (appState.patients[0] || null);

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Patients Management</h2>
                <p>Comprehensive patient registry, clinical vitals, medical history, and emergency contact records</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" data-action="open-add-patient">
                    ${ICONS.plus} Add New Patient
                </button>
            </div>
        </div>

        <div class="card" style="margin-bottom:24px;">
            <div class="filter-bar">
                <div class="filter-group">
                    <input type="text" id="patientSearchInput" class="input-control" style="min-width:240px;" placeholder="Search by patient name, ID, doctor, phone..." value="${escapeHtml(st.search)}">
                    <select id="patientDeptFilter" class="select-control">
                        ${depts.map(d => `<option value="${escapeHtml(d)}" ${st.department === d ? "selected" : ""}>${d === "All" ? "All Departments" : escapeHtml(d)}</option>`).join("")}
                    </select>
                    <select id="patientStatusFilter" class="select-control">
                        ${statuses.map(s => `<option value="${escapeHtml(s)}" ${st.status === s ? "selected" : ""}>${s === "All" ? "All Statuses" : escapeHtml(s)}</option>`).join("")}
                    </select>
                </div>
                <span class="text-xs text-muted font-semibold">${filtered.length} matching patients</span>
            </div>

            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            ${renderSortHeader("Patient ID", "id", st, "patients")}
                            ${renderSortHeader("Patient Name", "name", st, "patients")}
                            ${renderSortHeader("Age / Gender", "age", st, "patients")}
                            ${renderSortHeader("Department", "department", st, "patients")}
                            ${renderSortHeader("Assigned Doctor", "doctor", st, "patients")}
                            ${renderSortHeader("Admitted", "admittedDate", st, "patients")}
                            ${renderSortHeader("Status", "status", st, "patients")}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paginated.items.length === 0 ? `
                            <tr><td colspan="8" style="text-align:center;padding:30px;" class="text-muted">No patients match your search criteria.</td></tr>
                        ` : paginated.items.map(p => `
                            <tr class="${selectedPatient && selectedPatient.id === p.id ? "selected-row" : ""}">
                                <td><span class="font-semibold text-primary">${escapeHtml(p.id)}</span></td>
                                <td>
                                    <div class="user-cell">
                                        <div class="avatar avatar-sm ${getAvatarGradient(p.name)}">${getInitials(p.name)}</div>
                                        <div class="user-cell-info">
                                            <span class="user-cell-name" data-select-patient="${p.id}">${escapeHtml(p.name)}</span>
                                            <span class="user-cell-sub">${escapeHtml(p.phone)}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>${p.age} yrs &bull; ${escapeHtml(p.gender)} <span class="badge badge-info" style="margin-left:4px;">${escapeHtml(p.bloodType)}</span></td>
                                <td>${escapeHtml(p.department)}</td>
                                <td>${escapeHtml(p.doctor)}</td>
                                <td>${escapeHtml(p.admittedDate)}</td>
                                <td><span class="badge ${getStatusBadgeClass(p.status)}">${escapeHtml(p.status)}</span></td>
                                <td>
                                    <div class="action-btns">
                                        <button class="btn btn-xs btn-outline" data-select-patient="${p.id}" title="View Profile">${ICONS.eye} Profile</button>
                                        <button class="btn btn-xs btn-outline" data-edit-patient="${p.id}" title="Edit Patient">${ICONS.edit}</button>
                                        <button class="btn btn-xs btn-danger-soft" data-delete-patient="${p.id}" title="Delete Patient">${ICONS.trash}</button>
                                    </div>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
            ${renderPaginationFooter(paginated, "patients")}
        </div>

        ${selectedPatient ? renderPatientProfileSection(selectedPatient) : ""}
    `;
}

function renderPatientProfileSection(p) {
    const patientRecords = appState.medicalRecords.filter(r => r.patientId === p.id || r.patientName === p.name);
    const patientAppointments = appState.appointments.filter(a => a.patientId === p.id || a.patientName === p.name);
    const v = p.vitals || { bp: "120/80 mmHg", hr: "74 bpm", temp: "98.6 °F", spo2: "98%" };

    return `
        <div class="card" id="patientProfileSection">
            <div class="profile-banner">
                <div class="profile-banner-left">
                    <div class="avatar avatar-xl ${getAvatarGradient(p.name)}">${getInitials(p.name)}</div>
                    <div>
                        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                            <h3 style="font-size:20px;">${escapeHtml(p.name)}</h3>
                            <span class="badge ${getStatusBadgeClass(p.status)}">${escapeHtml(p.status)}</span>
                            <span class="badge badge-info">ID: ${escapeHtml(p.id)}</span>
                        </div>
                        <p class="text-sm text-muted" style="margin-top:4px;">
                            ${p.age} yrs &bull; ${escapeHtml(p.gender)} &bull; Blood Group: <strong>${escapeHtml(p.bloodType)}</strong> &bull; Primary Physician: <strong>${escapeHtml(p.doctor)}</strong> (${escapeHtml(p.department)})
                        </p>
                    </div>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button class="btn btn-outline btn-sm" data-edit-patient="${p.id}">${ICONS.edit} Edit Profile</button>
                    <button class="btn btn-teal btn-sm" data-book-for-patient="${p.id}">${ICONS.plus} Book Appointment</button>
                    <button class="btn btn-primary btn-sm" data-add-record-for-patient="${p.id}">${ICONS.plus} Add Medical Record</button>
                </div>
            </div>

            <div class="card-body">
                <h4 style="margin-bottom:12px;font-size:14px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;">Latest Clinical Telemetry &amp; Vitals</h4>
                <div class="vitals-grid">
                    <div class="vital-box">
                        <div class="vital-label">Blood Pressure</div>
                        <div class="vital-value">${escapeHtml(v.bp)}</div>
                    </div>
                    <div class="vital-box">
                        <div class="vital-label">Heart Rate</div>
                        <div class="vital-value text-teal">${escapeHtml(v.hr)}</div>
                    </div>
                    <div class="vital-box">
                        <div class="vital-label">Body Temperature</div>
                        <div class="vital-value">${escapeHtml(v.temp)}</div>
                    </div>
                    <div class="vital-box">
                        <div class="vital-label">Oxygen Saturation (SpO2)</div>
                        <div class="vital-value text-primary">${escapeHtml(v.spo2)}</div>
                    </div>
                </div>

                <div class="grid-1-1" style="margin-bottom:0;">
                    <div class="card" style="box-shadow:none;">
                        <div class="card-header">
                            <h4 class="card-title">Contact &amp; Clinical Background</h4>
                        </div>
                        <div class="card-body" style="display:flex;flex-direction:column;gap:10px;font-size:13.5px;">
                            <div><strong class="text-muted">Phone:</strong> ${escapeHtml(p.phone)}</div>
                            <div><strong class="text-muted">Email:</strong> ${escapeHtml(p.email)}</div>
                            <div><strong class="text-muted">Residential Address:</strong> ${escapeHtml(p.address)}</div>
                            <div><strong class="text-muted">Emergency Contact:</strong> ${escapeHtml(p.emergencyContact)}</div>
                            <div style="padding-top:8px;border-top:1px solid var(--border-subtle);">
                                <strong class="text-danger">Known Allergies:</strong> ${escapeHtml(p.allergies || "None reported")}
                            </div>
                            <div>
                                <strong class="text-muted">Chronic Conditions / History:</strong> ${escapeHtml(p.chronicConditions || "None")}
                            </div>
                        </div>
                    </div>

                    <div class="card" style="box-shadow:none;">
                        <div class="card-header">
                            <h4 class="card-title">Patient Medical History (${patientRecords.length} Records, ${patientAppointments.length} Visits)</h4>
                        </div>
                        <div class="card-body" style="display:flex;flex-direction:column;gap:12px;max-height:240px;overflow-y:auto;">
                            ${patientRecords.length === 0 ? `<p class="text-muted text-sm">No clinical diagnoses logged yet for this patient.</p>` : patientRecords.map(r => `
                                <div style="padding:10px 12px;background:var(--bg-app);border-radius:var(--radius-sm);border-left:3px solid var(--primary);">
                                    <div style="display:flex;justify-content:space-between;font-size:12px;" class="text-muted">
                                        <span><strong>${escapeHtml(r.date)}</strong> &bull; ${escapeHtml(r.doctorName)}</span>
                                        <span>${escapeHtml(r.id)}</span>
                                    </div>
                                    <div class="font-semibold" style="margin-top:3px;">${escapeHtml(r.diagnosis)}</div>
                                    <div class="text-xs text-muted" style="margin-top:3px;"><strong>Rx:</strong> ${escapeHtml(r.prescription)}</div>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/* ==========================================================================
   3. DOCTORS MANAGEMENT PAGE
   ========================================================================== */
function renderDoctorsPage() {
    const st = uiState.doctors;
    const depts = ["All", ...appState.departments.map(d => d.name)];
    const statuses = ["All", "Available", "In Surgery", "On Leave"];

    const filtered = appState.doctors.filter(d => {
        const q = st.search.trim().toLowerCase();
        const matchQ = !q ||
            d.name.toLowerCase().includes(q) ||
            d.specialty.toLowerCase().includes(q) ||
            d.department.toLowerCase().includes(q);
        const matchDept = st.department === "All" || d.department === st.department;
        const matchStatus = st.status === "All" || d.status === st.status;
        return matchQ && matchDept && matchStatus;
    });

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Doctors &amp; Specialists Directory</h2>
                <p>Manage attending physicians, medical specialties, working schedules, and real-time availability</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" data-action="open-add-doctor">
                    ${ICONS.plus} Add New Doctor
                </button>
            </div>
        </div>

        <div class="card" style="margin-bottom:24px;">
            <div class="filter-bar">
                <div class="filter-group">
                    <input type="text" id="doctorSearchInput" class="input-control" style="min-width:240px;" placeholder="Search doctor by name, specialty, department..." value="${escapeHtml(st.search)}">
                    <select id="doctorDeptFilter" class="select-control">
                        ${depts.map(d => `<option value="${escapeHtml(d)}" ${st.department === d ? "selected" : ""}>${d === "All" ? "All Departments" : escapeHtml(d)}</option>`).join("")}
                    </select>
                    <select id="doctorStatusFilter" class="select-control">
                        ${statuses.map(s => `<option value="${escapeHtml(s)}" ${st.status === s ? "selected" : ""}>${s === "All" ? "All Availability" : escapeHtml(s)}</option>`).join("")}
                    </select>
                </div>
                <span class="text-xs text-muted font-semibold">${filtered.length} specialists displayed</span>
            </div>
        </div>

        <div class="grid-3">
            ${filtered.length === 0 ? `
                <div class="card" style="grid-column:1/-1;padding:36px;text-align:center;" class="text-muted">No doctors found matching your filters.</div>
            ` : filtered.map(doc => `
                <div class="doctor-card">
                    <div>
                        <div class="doctor-card-top">
                            <div class="avatar avatar-lg ${getAvatarGradient(doc.name)}">${getInitials(doc.name)}</div>
                            <div style="flex:1;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                                    <h3 style="font-size:16px;cursor:pointer;" data-view-doctor="${doc.id}">${escapeHtml(doc.name)}</h3>
                                    <span class="badge ${getStatusBadgeClass(doc.status)}">${escapeHtml(doc.status)}</span>
                                </div>
                                <span class="doctor-specialty-tag">${escapeHtml(doc.specialty)}</span>
                                <div class="text-xs text-muted" style="margin-top:6px;">Department: <strong>${escapeHtml(doc.department)}</strong></div>
                            </div>
                        </div>

                        <p class="text-xs text-muted" style="margin-top:12px;line-height:1.5;">${escapeHtml(doc.bio)}</p>

                        <div style="margin-top:12px;">
                            <div class="text-xs font-semibold text-muted">Working Schedule:</div>
                            <div class="schedule-pills">
                                ${(doc.schedule || []).map(slot => `<span class="schedule-pill">${escapeHtml(slot)}</span>`).join("")}
                            </div>
                        </div>
                    </div>

                    <div>
                        <div class="doctor-stats-row" style="margin-bottom:14px;">
                            <div>
                                <div class="doctor-stat-val">${escapeHtml(doc.experience)}</div>
                                <div class="doctor-stat-lbl">Experience</div>
                            </div>
                            <div>
                                <div class="doctor-stat-val">${doc.patientsTreated}</div>
                                <div class="doctor-stat-lbl">Patients</div>
                            </div>
                            <div>
                                <div class="doctor-stat-val">★ ${doc.rating}</div>
                                <div class="doctor-stat-lbl">${formatCurrency(doc.fee)} / visit</div>
                            </div>
                        </div>

                        <div style="display:flex;gap:8px;">
                            <button class="btn btn-outline btn-sm" style="flex:1;" data-view-doctor="${doc.id}">${ICONS.eye} Profile</button>
                            <button class="btn btn-teal btn-sm" style="flex:1;" data-book-with-doctor="${doc.id}">${ICONS.plus} Book</button>
                            <button class="btn btn-outline btn-sm" data-edit-doctor="${doc.id}" title="Edit Doctor">${ICONS.edit}</button>
                            <button class="btn btn-danger-soft btn-sm" data-delete-doctor="${doc.id}" title="Delete Doctor">${ICONS.trash}</button>
                        </div>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

/* ==========================================================================
   4. APPOINTMENTS PAGE (Interactive Calendar + Status & Filters)
   ========================================================================== */
function renderAppointmentsPage() {
    const st = uiState.appointments;
    const depts = ["All", ...appState.departments.map(d => d.name)];
    const doctors = ["All", ...appState.doctors.map(d => d.name)];
    const statuses = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

    const filtered = appState.appointments.filter(a => {
        const q = st.search.trim().toLowerCase();
        const matchQ = !q ||
            a.patientName.toLowerCase().includes(q) ||
            a.doctorName.toLowerCase().includes(q) ||
            a.type.toLowerCase().includes(q) ||
            a.id.toLowerCase().includes(q);
        const matchDoc = st.doctor === "All" || a.doctorName === st.doctor;
        const matchDept = st.department === "All" || a.department === st.department;
        const matchStatus = st.status === "All" || a.status === st.status;
        const matchDate = !st.selectedDate || a.date === st.selectedDate;
        return matchQ && matchDoc && matchDept && matchStatus && matchDate;
    });

    const sorted = sortArray(filtered, st.sortBy, st.sortDir);
    const paginated = paginateArray(sorted, st.page, st.perPage);

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Appointment Scheduling &amp; Calendar</h2>
                <p>Interactive clinical calendar, patient consultations, and real-time status workflow</p>
            </div>
            <div class="page-header-actions">
                ${st.selectedDate ? `
                    <button class="btn btn-outline" id="clearCalendarDateBtn">
                        Showing: ${escapeHtml(st.selectedDate)} (Show All Dates)
                    </button>
                ` : ""}
                <button class="btn btn-primary" data-action="open-add-appointment">
                    ${ICONS.plus} Book New Appointment
                </button>
            </div>
        </div>

        <div class="calendar-layout">
            <!-- Interactive Calendar Widget -->
            <div class="card calendar-widget">
                ${renderCalendarWidget()}
            </div>

            <!-- Appointments Table & Filter Controls -->
            <div class="card">
                <div class="filter-bar">
                    <div class="filter-group">
                        <input type="text" id="aptSearchInput" class="input-control" style="min-width:190px;" placeholder="Search patient, doctor, reason..." value="${escapeHtml(st.search)}">
                        <select id="aptDoctorFilter" class="select-control">
                            ${doctors.map(d => `<option value="${escapeHtml(d)}" ${st.doctor === d ? "selected" : ""}>${d === "All" ? "All Doctors" : escapeHtml(d)}</option>`).join("")}
                        </select>
                        <select id="aptDeptFilter" class="select-control">
                            ${depts.map(d => `<option value="${escapeHtml(d)}" ${st.department === d ? "selected" : ""}>${d === "All" ? "All Departments" : escapeHtml(d)}</option>`).join("")}
                        </select>
                        <select id="aptStatusFilter" class="select-control">
                            ${statuses.map(s => `<option value="${escapeHtml(s)}" ${st.status === s ? "selected" : ""}>${s === "All" ? "All Statuses" : escapeHtml(s)}</option>`).join("")}
                        </select>
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="data-table">
                        <thead>
                            <tr>
                                ${renderSortHeader("ID", "id", st, "appointments")}
                                ${renderSortHeader("Patient", "patientName", st, "appointments")}
                                ${renderSortHeader("Doctor & Dept", "doctorName", st, "appointments")}
                                ${renderSortHeader("Date", "date", st, "appointments")}
                                ${renderSortHeader("Time", "time", st, "appointments")}
                                ${renderSortHeader("Status", "status", st, "appointments")}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${paginated.items.length === 0 ? `
                                <tr><td colspan="7" style="text-align:center;padding:32px;" class="text-muted">No appointments found for the selected date/filters.</td></tr>
                            ` : paginated.items.map(apt => `
                                <tr>
                                    <td><span class="font-semibold text-primary">${escapeHtml(apt.id)}</span></td>
                                    <td>
                                        <div class="user-cell">
                                            <div class="avatar avatar-sm ${getAvatarGradient(apt.patientName)}">${getInitials(apt.patientName)}</div>
                                            <div class="user-cell-info">
                                                <span class="user-cell-name" data-view-patient="${apt.patientId}">${escapeHtml(apt.patientName)}</span>
                                                <span class="user-cell-sub">${escapeHtml(apt.type)}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="font-semibold">${escapeHtml(apt.doctorName)}</div>
                                        <div class="text-xs text-muted">${escapeHtml(apt.department)}</div>
                                    </td>
                                    <td>${escapeHtml(apt.date)}</td>
                                    <td><strong>${escapeHtml(apt.time)}</strong></td>
                                    <td>
                                        <select class="select-control" style="height:30px;padding:0 8px;font-size:12px;font-weight:600;" data-change-apt-status="${apt.id}">
                                            ${["Pending", "Confirmed", "Completed", "Cancelled"].map(stOpt => `
                                                <option value="${stOpt}" ${apt.status === stOpt ? "selected" : ""}>${stOpt}</option>
                                            `).join("")}
                                        </select>
                                    </td>
                                    <td>
                                        <div class="action-btns">
                                            <button class="btn btn-xs btn-outline" data-edit-appointment="${apt.id}" title="Edit">${ICONS.edit}</button>
                                            <button class="btn btn-xs btn-danger-soft" data-delete-appointment="${apt.id}" title="Delete">${ICONS.trash}</button>
                                        </div>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
                ${renderPaginationFooter(paginated, "appointments")}
            </div>
        </div>
    `;
}

function renderCalendarWidget() {
    const st = uiState.appointments;
    const year = st.calYear;
    const month = st.calMonth;
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let cells = "";
    for (let i = 0; i < firstDay; i++) {
        cells += `<div class="cal-day empty"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const mStr = String(month + 1).padStart(2, "0");
        const dStr = String(d).padStart(2, "0");
        const fullDate = `${year}-${mStr}-${dStr}`;
        const count = appState.appointments.filter(a => a.date === fullDate).length;
        const isSelected = st.selectedDate === fullDate;
        const isToday = fullDate === "2026-11-26";

        let dots = "";
        if (count > 0) {
            const maxDots = Math.min(3, count);
            dots = `<div class="cal-dot-row">${"<span class='cal-dot'></span>".repeat(maxDots)}</div>`;
        }

        cells += `
            <button class="cal-day ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}" data-cal-date="${fullDate}" title="${count} appointment(s) on ${fullDate}">
                <span>${d}</span>
                ${dots}
            </button>
        `;
    }

    return `
        <div class="calendar-nav">
            <button class="icon-btn" style="width:32px;height:32px;" id="calPrevMonthBtn" aria-label="Previous Month">&larr;</button>
            <strong style="font-size:15px;">${monthNames[month]} ${year}</strong>
            <button class="icon-btn" style="width:32px;height:32px;" id="calNextMonthBtn" aria-label="Next Month">&rarr;</button>
        </div>
        <div class="calendar-grid-header">
            <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
        </div>
        <div class="calendar-grid-days">
            ${cells}
        </div>
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;">
            <span class="text-xs text-muted">Click a date to filter appointments</span>
            <button class="btn-link text-xs" id="calJumpTodayBtn">Today (Nov 26)</button>
        </div>
    `;
}

/* ==========================================================================
   5. DEPARTMENTS PAGE
   ========================================================================== */
function renderDepartmentsPage() {
    const q = uiState.departments.search.trim().toLowerCase();
    const filtered = appState.departments.filter(d =>
        !q || d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q) || d.head.toLowerCase().includes(q)
    );

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Hospital Departments &amp; Clinical Units</h2>
                <p>Card-based clinical wings, assigned specialists, inpatient bed occupancy, and patient volume</p>
            </div>
            <div class="page-header-actions">
                <input type="text" id="deptSearchInput" class="input-control" placeholder="Search departments..." value="${escapeHtml(uiState.departments.search)}">
                <button class="btn btn-primary" data-action="open-add-department">
                    ${ICONS.plus} Add Department
                </button>
            </div>
        </div>

        <div class="grid-3">
            ${filtered.map(dept => {
                const assignedDoctors = appState.doctors.filter(doc => doc.department === dept.name);
                const activePatients = appState.patients.filter(p => p.department === dept.name).length;
                const totalPatients = dept.patientsCount + activePatients;
                const pct = Math.min(100, Math.round((dept.bedsOccupied / dept.bedsTotal) * 100));

                return `
                    <div class="dept-card" style="border-top:4px solid ${dept.color};">
                        <div>
                            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                                <div>
                                    <h3 style="font-size:17px;">${escapeHtml(dept.name)}</h3>
                                    <span class="text-xs text-muted">${escapeHtml(dept.location)}</span>
                                </div>
                                <span class="badge badge-success">${escapeHtml(dept.status)}</span>
                            </div>

                            <p class="text-sm text-muted" style="margin:12px 0;line-height:1.55;">${escapeHtml(dept.description)}</p>

                            <div style="padding:10px 12px;background:var(--bg-app);border-radius:var(--radius-sm);font-size:12.5px;margin-bottom:12px;">
                                <div><strong class="text-muted">Head of Department:</strong> ${escapeHtml(dept.head)}</div>
                                <div style="margin-top:4px;"><strong class="text-muted">Registered Patients:</strong> ${totalPatients} patients</div>
                            </div>

                            <div class="dept-progress-item" style="margin-bottom:14px;">
                                <div class="dept-progress-top">
                                    <span class="text-xs">Ward Bed Occupancy</span>
                                    <span class="text-xs text-muted">${dept.bedsOccupied}/${dept.bedsTotal} beds (${pct}%)</span>
                                </div>
                                <div class="progress-track">
                                    <div class="progress-fill" style="width:${pct}%;background:${dept.color};"></div>
                                </div>
                            </div>

                            <div>
                                <div class="text-xs font-semibold text-muted" style="margin-bottom:6px;">Assigned Doctors (${assignedDoctors.length}):</div>
                                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                                    ${assignedDoctors.length === 0 ? `<span class="text-xs text-muted">No specialists assigned</span>` : assignedDoctors.map(d => `
                                        <span class="schedule-pill" style="cursor:pointer;" data-view-doctor="${d.id}">${escapeHtml(d.name)}</span>
                                    `).join("")}
                                </div>
                            </div>
                        </div>

                        <div style="display:flex;gap:8px;padding-top:12px;border-top:1px solid var(--border-subtle);">
                            <button class="btn btn-outline btn-sm" style="flex:1;" data-filter-dept-patients="${escapeHtml(dept.name)}">View Patients</button>
                            <button class="btn btn-outline btn-sm" data-edit-department="${dept.id}">${ICONS.edit}</button>
                            <button class="btn btn-danger-soft btn-sm" data-delete-department="${dept.id}">${ICONS.trash}</button>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

/* ==========================================================================
   6. MEDICAL RECORDS PAGE
   ========================================================================== */
function renderMedicalRecordsPage() {
    const st = uiState.records;
    const depts = ["All", ...appState.departments.map(d => d.name)];
    const patients = ["All", ...appState.patients.map(p => p.name)];

    const filtered = appState.medicalRecords.filter(r => {
        const q = st.search.trim().toLowerCase();
        const matchQ = !q ||
            r.patientName.toLowerCase().includes(q) ||
            r.diagnosis.toLowerCase().includes(q) ||
            r.prescription.toLowerCase().includes(q) ||
            r.labResults.toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q);
        const matchDept = st.department === "All" || r.department === st.department;
        const matchPt = st.patientId === "All" || r.patientName === st.patientId;
        return matchQ && matchDept && matchPt;
    });

    const sorted = sortArray(filtered, st.sortBy, st.sortDir);
    const paginated = paginateArray(sorted, st.page, st.perPage);

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Electronic Medical Records (EMR)</h2>
                <p>Patient medical history, clinical diagnoses, prescriptions, laboratory results, and physician notes</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" data-action="open-add-record">
                    ${ICONS.plus} Add Medical Record
                </button>
            </div>
        </div>

        <div class="card">
            <div class="filter-bar">
                <div class="filter-group">
                    <input type="text" id="recordSearchInput" class="input-control" style="min-width:250px;" placeholder="Search diagnosis, prescription, lab results, patient..." value="${escapeHtml(st.search)}">
                    <select id="recordPatientFilter" class="select-control">
                        ${patients.map(p => `<option value="${escapeHtml(p)}" ${st.patientId === p ? "selected" : ""}>${p === "All" ? "All Patients" : escapeHtml(p)}</option>`).join("")}
                    </select>
                    <select id="recordDeptFilter" class="select-control">
                        ${depts.map(d => `<option value="${escapeHtml(d)}" ${st.department === d ? "selected" : ""}>${d === "All" ? "All Departments" : escapeHtml(d)}</option>`).join("")}
                    </select>
                </div>
                <span class="text-xs text-muted font-semibold">${filtered.length} clinical records</span>
            </div>

            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            ${renderSortHeader("Record ID", "id", st, "records")}
                            ${renderSortHeader("Patient", "patientName", st, "records")}
                            ${renderSortHeader("Diagnosis", "diagnosis", st, "records")}
                            <th>Prescriptions (Rx)</th>
                            <th>Laboratory Results</th>
                            ${renderSortHeader("Date", "date", st, "records")}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paginated.items.length === 0 ? `
                            <tr><td colspan="7" style="text-align:center;padding:30px;" class="text-muted">No medical records match your filter.</td></tr>
                        ` : paginated.items.map(rec => `
                            <tr>
                                <td><span class="font-semibold text-primary">${escapeHtml(rec.id)}</span></td>
                                <td>
                                    <div class="font-semibold">${escapeHtml(rec.patientName)}</div>
                                    <div class="text-xs text-muted">${escapeHtml(rec.doctorName)} &bull; ${escapeHtml(rec.department)}</div>
                                </td>
                                <td>
                                    <div class="font-semibold">${escapeHtml(rec.diagnosis)}</div>
                                    <div class="text-xs text-muted" style="margin-top:2px;">${escapeHtml(rec.notes)}</div>
                                </td>
                                <td style="max-width:220px;"><span class="text-xs">${escapeHtml(rec.prescription)}</span></td>
                                <td style="max-width:220px;"><span class="text-xs">${escapeHtml(rec.labResults)}</span></td>
                                <td>${escapeHtml(rec.date)}</td>
                                <td>
                                    <div class="action-btns">
                                        <button class="btn btn-xs btn-outline" data-view-record="${rec.id}" title="Full Report">${ICONS.eye}</button>
                                        <button class="btn btn-xs btn-outline" data-edit-record="${rec.id}" title="Edit">${ICONS.edit}</button>
                                        <button class="btn btn-xs btn-danger-soft" data-delete-record="${rec.id}" title="Delete">${ICONS.trash}</button>
                                    </div>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
            ${renderPaginationFooter(paginated, "records")}
        </div>
    `;
}

/* ==========================================================================
   7. BILLING & PAYMENTS PAGE
   ========================================================================== */
function renderBillingPage() {
    const st = uiState.billing;
    const paidTotal = appState.invoices.filter(i => i.status === "Paid").reduce((s, i) => s + Number(i.amount), 0);
    const pendingTotal = appState.invoices.filter(i => i.status === "Pending").reduce((s, i) => s + Number(i.amount), 0);
    const overdueTotal = appState.invoices.filter(i => i.status === "Overdue").reduce((s, i) => s + Number(i.amount), 0);

    const filtered = appState.invoices.filter(inv => {
        const q = st.search.trim().toLowerCase();
        const matchQ = !q ||
            inv.patientName.toLowerCase().includes(q) ||
            inv.id.toLowerCase().includes(q) ||
            inv.service.toLowerCase().includes(q);
        const matchSt = st.status === "All" || inv.status === st.status;
        return matchQ && matchSt;
    });

    const sorted = sortArray(filtered, st.sortBy, st.sortDir);
    const paginated = paginateArray(sorted, st.page, st.perPage);

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Billing, Invoices &amp; Financial Revenue</h2>
                <p>Patient invoices, insurance claims, payment statuses, and hospital revenue history</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" data-action="open-add-invoice">
                    ${ICONS.plus} Create New Invoice
                </button>
            </div>
        </div>

        <div class="kpi-grid" style="grid-template-columns:repeat(3, 1fr);">
            <div class="kpi-card">
                <div class="kpi-info">
                    <span class="kpi-label">Total Revenue (Paid)</span>
                    <span class="kpi-value text-teal">${formatCurrency(paidTotal)}</span>
                    <span class="kpi-trend up">● ${appState.invoices.filter(i => i.status === "Paid").length} settled invoices</span>
                </div>
                <div class="kpi-icon-box kpi-teal">${ICONS.dollar}</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-info">
                    <span class="kpi-label">Pending Insurance / Claims</span>
                    <span class="kpi-value">${formatCurrency(pendingTotal)}</span>
                    <span class="kpi-trend neutral">● ${appState.invoices.filter(i => i.status === "Pending").length} awaiting clearance</span>
                </div>
                <div class="kpi-icon-box kpi-amber">${ICONS.billing}</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-info">
                    <span class="kpi-label">Overdue Balances</span>
                    <span class="kpi-value text-danger">${formatCurrency(overdueTotal)}</span>
                    <span class="kpi-trend">● ${appState.invoices.filter(i => i.status === "Overdue").length} requires follow-up</span>
                </div>
                <div class="kpi-icon-box kpi-purple">${ICONS.records}</div>
            </div>
        </div>

        <div class="card">
            <div class="filter-bar">
                <div class="filter-group">
                    <input type="text" id="billingSearchInput" class="input-control" style="min-width:250px;" placeholder="Search invoice ID, patient name, medical service..." value="${escapeHtml(st.search)}">
                    <select id="billingStatusFilter" class="select-control">
                        ${["All", "Paid", "Pending", "Overdue"].map(s => `<option value="${s}" ${st.status === s ? "selected" : ""}>${s === "All" ? "All Payment Statuses" : s}</option>`).join("")}
                    </select>
                </div>
                <span class="text-xs text-muted font-semibold">${filtered.length} invoices</span>
            </div>

            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            ${renderSortHeader("Invoice ID", "id", st, "billing")}
                            ${renderSortHeader("Patient", "patientName", st, "billing")}
                            <th>Clinical Service / Description</th>
                            <th>Payment Method</th>
                            ${renderSortHeader("Date", "date", st, "billing")}
                            ${renderSortHeader("Amount", "amount", st, "billing")}
                            ${renderSortHeader("Status", "status", st, "billing")}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paginated.items.length === 0 ? `
                            <tr><td colspan="8" style="text-align:center;padding:30px;" class="text-muted">No invoices found.</td></tr>
                        ` : paginated.items.map(inv => `
                            <tr>
                                <td><span class="font-semibold text-primary">${escapeHtml(inv.id)}</span></td>
                                <td>
                                    <div class="font-semibold">${escapeHtml(inv.patientName)}</div>
                                    <div class="text-xs text-muted">${escapeHtml(inv.department)}</div>
                                </td>
                                <td>${escapeHtml(inv.service)}</td>
                                <td><span class="text-xs">${escapeHtml(inv.method)}</span></td>
                                <td>${escapeHtml(inv.date)}</td>
                                <td><strong style="font-size:14px;">${formatCurrency(inv.amount)}</strong></td>
                                <td><span class="badge ${getStatusBadgeClass(inv.status)}">${escapeHtml(inv.status)}</span></td>
                                <td>
                                    <div class="action-btns">
                                        ${inv.status !== "Paid" ? `
                                            <button class="btn btn-xs btn-teal-soft" data-mark-invoice-paid="${inv.id}">Mark Paid</button>
                                        ` : ""}
                                        <button class="btn btn-xs btn-outline" data-edit-invoice="${inv.id}">${ICONS.edit}</button>
                                        <button class="btn btn-xs btn-danger-soft" data-delete-invoice="${inv.id}">${ICONS.trash}</button>
                                    </div>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
            ${renderPaginationFooter(paginated, "billing")}
        </div>
    `;
}

/* ==========================================================================
   8. STAFF MANAGEMENT PAGE
   ========================================================================== */
function renderStaffPage() {
    const st = uiState.staff;
    const statuses = ["All", "Active", "On Leave", "Inactive"];

    const filtered = appState.staff.filter(m => {
        const q = st.search.trim().toLowerCase();
        const matchQ = !q ||
            m.name.toLowerCase().includes(q) ||
            m.role.toLowerCase().includes(q) ||
            m.department.toLowerCase().includes(q) ||
            m.email.toLowerCase().includes(q);
        const matchStatus = st.status === "All" || m.status === st.status;
        return matchQ && matchStatus;
    });

    const sorted = sortArray(filtered, st.sortBy, st.sortDir);
    const paginated = paginateArray(sorted, st.page, st.perPage);

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Hospital Staff &amp; Workforce Management</h2>
                <p>Nursing staff, pharmacists, laboratory technologists, administrative personnel, and shift assignments</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" data-action="open-add-staff">
                    ${ICONS.plus} Add Staff Member
                </button>
            </div>
        </div>

        <div class="card">
            <div class="filter-bar">
                <div class="filter-group">
                    <input type="text" id="staffSearchInput" class="input-control" style="min-width:250px;" placeholder="Search staff by name, job role, department, email..." value="${escapeHtml(st.search)}">
                    <select id="staffStatusFilter" class="select-control">
                        ${statuses.map(s => `<option value="${s}" ${st.status === s ? "selected" : ""}>${s === "All" ? "All Account Statuses" : s}</option>`).join("")}
                    </select>
                </div>
                <span class="text-xs text-muted font-semibold">${filtered.length} employees</span>
            </div>

            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            ${renderSortHeader("Employee ID", "id", st, "staff")}
                            ${renderSortHeader("Employee Name", "name", st, "staff")}
                            ${renderSortHeader("Job Role", "role", st, "staff")}
                            ${renderSortHeader("Department", "department", st, "staff")}
                            <th>Assigned Shift</th>
                            <th>Contact Info</th>
                            ${renderSortHeader("Account Status", "status", st, "staff")}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paginated.items.length === 0 ? `
                            <tr><td colspan="8" style="text-align:center;padding:30px;" class="text-muted">No staff members found.</td></tr>
                        ` : paginated.items.map(emp => `
                            <tr>
                                <td><span class="font-semibold text-primary">${escapeHtml(emp.id)}</span></td>
                                <td>
                                    <div class="user-cell">
                                        <div class="avatar avatar-sm ${getAvatarGradient(emp.name)}">${getInitials(emp.name)}</div>
                                        <div class="user-cell-info">
                                            <span class="font-semibold" style="color:var(--text-main);">${escapeHtml(emp.name)}</span>
                                            <span class="user-cell-sub">Joined ${escapeHtml(emp.joinedDate)}</span>
                                        </div>
                                    </div>
                                </td>
                                <td><span class="font-semibold">${escapeHtml(emp.role)}</span></td>
                                <td>${escapeHtml(emp.department)}</td>
                                <td><span class="schedule-pill">${escapeHtml(emp.shift)}</span></td>
                                <td>
                                    <div class="text-xs">${escapeHtml(emp.phone)}</div>
                                    <div class="text-xs text-muted">${escapeHtml(emp.email)}</div>
                                </td>
                                <td><span class="badge ${getStatusBadgeClass(emp.status)}">${escapeHtml(emp.status)}</span></td>
                                <td>
                                    <div class="action-btns">
                                        <button class="btn btn-xs btn-outline" data-edit-staff="${emp.id}">${ICONS.edit}</button>
                                        <button class="btn btn-xs btn-danger-soft" data-delete-staff="${emp.id}">${ICONS.trash}</button>
                                    </div>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
            ${renderPaginationFooter(paginated, "staff")}
        </div>
    `;
}

/* ==========================================================================
   9. SETTINGS PAGE
   ========================================================================== */
function renderSettingsPage() {
    const tab = uiState.settingsTab;
    const h = appState.hospitalInfo;
    const u = appState.currentUser;

    return `
        <div class="page-header">
            <div class="page-header-title">
                <h2>Platform Settings &amp; Administration</h2>
                <p>Configure hospital information, personal profile, system preferences, and security settings</p>
            </div>
        </div>

        <div class="card">
            <div class="tabs-nav">
                <button class="tab-btn ${tab === "hospital" ? "active" : ""}" data-settings-tab="hospital">Hospital Information</button>
                <button class="tab-btn ${tab === "profile" ? "active" : ""}" data-settings-tab="profile">User Profile</button>
                <button class="tab-btn ${tab === "preferences" ? "active" : ""}" data-settings-tab="preferences">System Preferences</button>
                <button class="tab-btn ${tab === "account" ? "active" : ""}" data-settings-tab="account">Account &amp; Security</button>
            </div>

            <div class="card-body">
                ${tab === "hospital" ? `
                    <form id="hospitalSettingsForm" style="max-width:760px;">
                        <div class="form-grid">
                            <div class="form-group">
                                <label class="form-label">Hospital Name *</label>
                                <input type="text" name="name" class="input-control" value="${escapeHtml(h.name)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Facility Registration Code *</label>
                                <input type="text" name="code" class="input-control" value="${escapeHtml(h.code)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Official Administrative Email *</label>
                                <input type="email" name="email" class="input-control" value="${escapeHtml(h.email)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Main Switchboard Phone *</label>
                                <input type="text" name="phone" class="input-control" value="${escapeHtml(h.phone)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Total Inpatient Bed Capacity</label>
                                <input type="number" name="bedCapacity" class="input-control" value="${escapeHtml(h.bedCapacity)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Accreditation Tier</label>
                                <input type="text" name="accreditation" class="input-control" value="${escapeHtml(h.accreditation)}">
                            </div>
                            <div class="form-group full-width">
                                <label class="form-label">Campus Street Address *</label>
                                <input type="text" name="address" class="input-control" value="${escapeHtml(h.address)}" required>
                            </div>
                        </div>
                        <div style="margin-top:20px;">
                            <button type="submit" class="btn btn-primary">Save Hospital Information</button>
                        </div>
                    </form>
                ` : ""}

                ${tab === "profile" ? `
                    <form id="profileSettingsForm" style="max-width:760px;">
                        <div style="display:flex;align-items:center;gap:16px;margin-bottom:22px;">
                            <div class="avatar avatar-xl bg-gradient-blue">${getInitials(u.name)}</div>
                            <div>
                                <h3>${escapeHtml(u.name)}</h3>
                                <p class="text-sm text-muted">${escapeHtml(u.role)} &bull; ${escapeHtml(u.department)}</p>
                            </div>
                        </div>
                        <div class="form-grid">
                            <div class="form-group">
                                <label class="form-label">Full Name *</label>
                                <input type="text" name="name" class="input-control" value="${escapeHtml(u.name)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Clinical Title / Role *</label>
                                <input type="text" name="role" class="input-control" value="${escapeHtml(u.role)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email Address *</label>
                                <input type="email" name="email" class="input-control" value="${escapeHtml(u.email)}" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Direct Phone *</label>
                                <input type="text" name="phone" class="input-control" value="${escapeHtml(u.phone)}" required>
                            </div>
                        </div>
                        <div style="margin-top:20px;">
                            <button type="submit" class="btn btn-primary">Update User Profile</button>
                        </div>
                    </form>
                ` : ""}

                ${tab === "preferences" ? `
                    <form id="preferencesSettingsForm" style="max-width:680px;display:flex;flex-direction:column;gap:18px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;padding:14px;background:var(--bg-app);border-radius:var(--radius-md);">
                            <div>
                                <strong>Interface Color Theme</strong>
                                <p class="text-xs text-muted">Switch between Clean Clinical White and Dark Night-Shift mode</p>
                            </div>
                            <select name="theme" class="select-control">
                                <option value="light" ${u.theme !== "dark" ? "selected" : ""}>Clinical Light (Default)</option>
                                <option value="dark" ${u.theme === "dark" ? "selected" : ""}>Night-Shift Dark Mode</option>
                            </select>
                        </div>

                        <label style="display:flex;justify-content:space-between;align-items:center;padding:14px;background:var(--bg-app);border-radius:var(--radius-md);cursor:pointer;">
                            <div>
                                <strong>Critical Lab &amp; ICU Email Alerts</strong>
                                <p class="text-xs text-muted">Receive immediate notifications for abnormal lab biomarkers</p>
                            </div>
                            <input type="checkbox" name="emailAlerts" ${u.emailAlerts ? "checked" : ""} style="width:18px;height:18px;">
                        </label>

                        <label style="display:flex;justify-content:space-between;align-items:center;padding:14px;background:var(--bg-app);border-radius:var(--radius-md);cursor:pointer;">
                            <div>
                                <strong>Automated SMS Appointment Reminders</strong>
                                <p class="text-xs text-muted">Dispatch SMS confirmations to patients 24h prior to visit</p>
                            </div>
                            <input type="checkbox" name="smsAlerts" ${u.smsAlerts ? "checked" : ""} style="width:18px;height:18px;">
                        </label>

                        <div>
                            <button type="submit" class="btn btn-primary">Save System Preferences</button>
                        </div>
                    </form>
                ` : ""}

                ${tab === "account" ? `
                    <form id="accountSecurityForm" style="max-width:620px;">
                        <h4 style="margin-bottom:14px;">Change Account Password &amp; HIPAA Security</h4>
                        <div class="form-grid">
                            <div class="form-group full-width">
                                <label class="form-label">Current Password *</label>
                                <input type="password" name="currentPass" class="input-control" placeholder="Enter current password" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">New Password * (min 6 chars)</label>
                                <input type="password" name="newPass" class="input-control" placeholder="New password" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Confirm New Password *</label>
                                <input type="password" name="confirmPass" class="input-control" placeholder="Confirm new password" required>
                            </div>
                        </div>
                        <div style="margin-top:20px;display:flex;gap:12px;">
                            <button type="submit" class="btn btn-primary">Update Password</button>
                            <button type="button" id="factoryResetBtn" class="btn btn-danger-soft">Reset All Demo Data</button>
                        </div>
                    </form>
                ` : ""}
            </div>
        </div>
    `;
}

/* ==========================================================================
   MODAL DIALOGS & CRUD FORMS (With Validation)
   ========================================================================== */
function openModal(title, bodyHtml, isLarge = false) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = bodyHtml;
    const card = document.getElementById("modalContainer");
    card.classList.toggle("modal-lg", isLarge);
    document.getElementById("modalBackdrop").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
    document.getElementById("modalBody").innerHTML = "";
}

function openPatientModal(patientId = null) {
    const existing = patientId ? appState.patients.find(p => p.id === patientId) : null;
    const depts = appState.departments.map(d => d.name);
    const docs = appState.doctors.map(d => d.name);

    openModal(existing ? `Edit Patient — ${existing.name}` : "Register New Patient", `
        <form id="patientModalForm" novalidate>
            <input type="hidden" name="id" value="${existing ? escapeHtml(existing.id) : ""}">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Full Name *</label>
                    <input type="text" name="name" class="input-control" value="${existing ? escapeHtml(existing.name) : ""}" placeholder="e.g. Jonathan Miller" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Age *</label>
                    <input type="number" name="age" min="0" max="125" class="input-control" value="${existing ? existing.age : ""}" placeholder="e.g. 42" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Gender *</label>
                    <select name="gender" class="select-control">
                        ${["Female", "Male", "Other"].map(g => `<option value="${g}" ${existing && existing.gender === g ? "selected" : ""}>${g}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Blood Group *</label>
                    <select name="bloodType" class="select-control">
                        ${["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map(b => `<option value="${b}" ${existing && existing.bloodType === b ? "selected" : ""}>${b}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Department *</label>
                    <select name="department" class="select-control">
                        ${depts.map(d => `<option value="${escapeHtml(d)}" ${existing && existing.department === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Assigned Doctor *</label>
                    <select name="doctor" class="select-control">
                        ${docs.map(d => `<option value="${escapeHtml(d)}" ${existing && existing.doctor === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Phone Number *</label>
                    <input type="text" name="phone" class="input-control" value="${existing ? escapeHtml(existing.phone) : ""}" placeholder="+1 (212) 555-0190" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email Address</label>
                    <input type="email" name="email" class="input-control" value="${existing ? escapeHtml(existing.email) : ""}" placeholder="patient@email.com">
                </div>
                <div class="form-group">
                    <label class="form-label">Clinical Status *</label>
                    <select name="status" class="select-control">
                        ${["In Treatment", "Outpatient", "Critical", "Completed"].map(s => `<option value="${s}" ${existing && existing.status === s ? "selected" : ""}>${s}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Known Allergies</label>
                    <input type="text" name="allergies" class="input-control" value="${existing ? escapeHtml(existing.allergies) : "None Known"}">
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Chronic Conditions / Medical Notes</label>
                    <input type="text" name="chronicConditions" class="input-control" value="${existing ? escapeHtml(existing.chronicConditions) : ""}" placeholder="e.g. Hypertension, Type 2 Diabetes">
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Residential Address</label>
                    <input type="text" name="address" class="input-control" value="${existing ? escapeHtml(existing.address) : ""}" placeholder="Street, City, State">
                </div>
            </div>
            <div id="modalFormError" class="form-error" style="margin-top:8px;"></div>
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" data-close-modal="true">Cancel</button>
                <button type="submit" class="btn btn-primary">${existing ? "Save Changes" : "Register Patient"}</button>
            </div>
        </form>
    `);
}

function openDoctorModal(doctorId = null) {
    const existing = doctorId ? appState.doctors.find(d => d.id === doctorId) : null;
    const depts = appState.departments.map(d => d.name);

    openModal(existing ? `Edit Doctor — ${existing.name}` : "Add New Medical Specialist", `
        <form id="doctorModalForm" novalidate>
            <input type="hidden" name="id" value="${existing ? escapeHtml(existing.id) : ""}">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Doctor Full Name *</label>
                    <input type="text" name="name" class="input-control" value="${existing ? escapeHtml(existing.name) : ""}" placeholder="e.g. Dr. Evelyn Carter" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Medical Specialty *</label>
                    <input type="text" name="specialty" class="input-control" value="${existing ? escapeHtml(existing.specialty) : ""}" placeholder="e.g. Cardiothoracic Surgery" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Department *</label>
                    <select name="department" class="select-control">
                        ${depts.map(d => `<option value="${escapeHtml(d)}" ${existing && existing.department === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Availability Status *</label>
                    <select name="status" class="select-control">
                        ${["Available", "In Surgery", "On Leave"].map(s => `<option value="${s}" ${existing && existing.status === s ? "selected" : ""}>${s}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Experience *</label>
                    <input type="text" name="experience" class="input-control" value="${existing ? escapeHtml(existing.experience) : "10 yrs"}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Consultation Fee ($) *</label>
                    <input type="number" name="fee" class="input-control" value="${existing ? existing.fee : 220}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email Address *</label>
                    <input type="email" name="email" class="input-control" value="${existing ? escapeHtml(existing.email) : ""}" placeholder="doctor@medcore-hospital.org" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Direct Phone *</label>
                    <input type="text" name="phone" class="input-control" value="${existing ? escapeHtml(existing.phone) : ""}" placeholder="+1 (212) 555-0199" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Working Schedule (comma-separated slots) *</label>
                    <input type="text" name="schedule" class="input-control" value="${existing ? escapeHtml((existing.schedule || []).join(", ")) : "Mon 09:00-17:00, Wed 09:00-17:00, Fri 09:00-15:00"}" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Professional Biography</label>
                    <textarea name="bio" rows="2" class="input-control">${existing ? escapeHtml(existing.bio) : ""}</textarea>
                </div>
            </div>
            <div id="modalFormError" class="form-error" style="margin-top:8px;"></div>
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" data-close-modal="true">Cancel</button>
                <button type="submit" class="btn btn-primary">${existing ? "Update Specialist" : "Add Doctor"}</button>
            </div>
        </form>
    `);
}

function openDoctorProfileModal(doctorId) {
    const doc = appState.doctors.find(d => d.id === doctorId);
    if (!doc) return;
    const docAppointments = appState.appointments.filter(a => a.doctorName === doc.name);

    openModal(`Specialist Profile — ${doc.name}`, `
        <div style="display:flex;align-items:center;gap:16px;padding-bottom:16px;border-bottom:1px solid var(--border-subtle);">
            <div class="avatar avatar-xl ${getAvatarGradient(doc.name)}">${getInitials(doc.name)}</div>
            <div>
                <div style="display:flex;align-items:center;gap:8px;">
                    <h3 style="font-size:19px;">${escapeHtml(doc.name)}</h3>
                    <span class="badge ${getStatusBadgeClass(doc.status)}">${escapeHtml(doc.status)}</span>
                </div>
                <div class="doctor-specialty-tag">${escapeHtml(doc.specialty)}</div>
                <div class="text-xs text-muted" style="margin-top:6px;">${escapeHtml(doc.email)} &bull; ${escapeHtml(doc.phone)}</div>
            </div>
        </div>
        <p class="text-sm" style="margin:14px 0;">${escapeHtml(doc.bio)}</p>
        <div class="doctor-stats-row" style="margin-bottom:16px;">
            <div><div class="doctor-stat-val">${escapeHtml(doc.experience)}</div><div class="doctor-stat-lbl">Clinical Experience</div></div>
            <div><div class="doctor-stat-val">${doc.patientsTreated}</div><div class="doctor-stat-lbl">Patients Treated</div></div>
            <div><div class="doctor-stat-val">${formatCurrency(doc.fee)}</div><div class="doctor-stat-lbl">Consultation Fee</div></div>
        </div>
        <div>
            <strong class="text-xs text-muted">ACTIVE SCHEDULE SLOTS:</strong>
            <div class="schedule-pills" style="margin-top:6px;">
                ${(doc.schedule || []).map(s => `<span class="schedule-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
        </div>
        <div style="margin-top:16px;">
            <strong class="text-xs text-muted">UPCOMING APPOINTMENTS (${docAppointments.length}):</strong>
            <div style="margin-top:8px;display:flex;flex-direction:column;gap:8px;">
                ${docAppointments.length === 0 ? `<span class="text-xs text-muted">No scheduled appointments.</span>` : docAppointments.map(a => `
                    <div style="display:flex;justify-content:space-between;padding:8px 12px;background:var(--bg-app);border-radius:var(--radius-sm);font-size:12.5px;">
                        <span><strong>${escapeHtml(a.patientName)}</strong> — ${escapeHtml(a.type)}</span>
                        <span>${escapeHtml(a.date)} at ${escapeHtml(a.time)}</span>
                    </div>
                `).join("")}
            </div>
        </div>
        <div class="modal-actions">
            <button type="button" class="btn btn-outline" data-close-modal="true">Close</button>
            <button type="button" class="btn btn-primary" data-book-with-doctor="${doc.id}">Book Appointment with ${escapeHtml(doc.name)}</button>
        </div>
    `);
}

function openAppointmentModal(aptId = null, prefill = {}) {
    const existing = aptId ? appState.appointments.find(a => a.id === aptId) : null;
    const selPatient = existing ? existing.patientName : (prefill.patientName || (appState.patients[0]?.name || ""));
    const selDoctor = existing ? existing.doctorName : (prefill.doctorName || (appState.doctors[0]?.name || ""));
    const selDept = existing ? existing.department : (prefill.department || (appState.departments[0]?.name || "Cardiology"));

    openModal(existing ? `Edit Appointment — ${existing.id}` : "Book Clinical Appointment", `
        <form id="appointmentModalForm" novalidate>
            <input type="hidden" name="id" value="${existing ? escapeHtml(existing.id) : ""}">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Select Patient *</label>
                    <select name="patientName" class="select-control">
                        ${appState.patients.map(p => `<option value="${escapeHtml(p.name)}" ${selPatient === p.name ? "selected" : ""}>${escapeHtml(p.name)} (${escapeHtml(p.id)})</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Attending Doctor *</label>
                    <select name="doctorName" class="select-control">
                        ${appState.doctors.map(d => `<option value="${escapeHtml(d.name)}" ${selDoctor === d.name ? "selected" : ""}>${escapeHtml(d.name)} (${escapeHtml(d.department)})</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Department *</label>
                    <select name="department" class="select-control">
                        ${appState.departments.map(d => `<option value="${escapeHtml(d.name)}" ${selDept === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Consultation Reason / Type *</label>
                    <input type="text" name="type" class="input-control" value="${existing ? escapeHtml(existing.type) : ""}" placeholder="e.g. Cardiac Checkup & ECG" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Appointment Date *</label>
                    <input type="date" name="date" class="input-control" value="${existing ? escapeHtml(existing.date) : (uiState.appointments.selectedDate || "2026-11-26")}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Appointment Time *</label>
                    <input type="time" name="time" class="input-control" value="${existing ? escapeHtml(existing.time) : "10:00"}" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Appointment Status *</label>
                    <select name="status" class="select-control">
                        ${["Pending", "Confirmed", "Completed", "Cancelled"].map(s => `<option value="${s}" ${existing && existing.status === s ? "selected" : (!existing && s === "Confirmed" ? "selected" : "")}>${s}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Clinical Instructions / Notes</label>
                    <textarea name="notes" rows="2" class="input-control" placeholder="Preparation instructions or clinical observations...">${existing ? escapeHtml(existing.notes) : ""}</textarea>
                </div>
            </div>
            <div id="modalFormError" class="form-error" style="margin-top:8px;"></div>
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" data-close-modal="true">Cancel</button>
                <button type="submit" class="btn btn-primary">${existing ? "Update Appointment" : "Confirm Booking"}</button>
            </div>
        </form>
    `);
}

function openDepartmentModal(deptId = null) {
    const existing = deptId ? appState.departments.find(d => d.id === deptId) : null;
    openModal(existing ? `Edit Department — ${existing.name}` : "Create Hospital Department", `
        <form id="departmentModalForm" novalidate>
            <input type="hidden" name="id" value="${existing ? escapeHtml(existing.id) : ""}">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Department Name *</label>
                    <input type="text" name="name" class="input-control" value="${existing ? escapeHtml(existing.name) : ""}" placeholder="e.g. Dermatology" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Head of Department *</label>
                    <input type="text" name="head" class="input-control" value="${existing ? escapeHtml(existing.head) : ""}" placeholder="e.g. Dr. Sarah Jenkins" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Total Ward Beds *</label>
                    <input type="number" name="bedsTotal" min="1" class="input-control" value="${existing ? existing.bedsTotal : 30}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Occupied Beds *</label>
                    <input type="number" name="bedsOccupied" min="0" class="input-control" value="${existing ? existing.bedsOccupied : 18}" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Wing / Floor Location *</label>
                    <input type="text" name="location" class="input-control" value="${existing ? escapeHtml(existing.location) : "Building A — Floor 2"}" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Clinical Description *</label>
                    <textarea name="description" rows="2" class="input-control" required>${existing ? escapeHtml(existing.description) : ""}</textarea>
                </div>
            </div>
            <div id="modalFormError" class="form-error" style="margin-top:8px;"></div>
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" data-close-modal="true">Cancel</button>
                <button type="submit" class="btn btn-primary">${existing ? "Save Department" : "Create Department"}</button>
            </div>
        </form>
    `);
}

function openMedicalRecordModal(recId = null, prefillPatientName = null) {
    const existing = recId ? appState.medicalRecords.find(r => r.id === recId) : null;
    const selPt = existing ? existing.patientName : (prefillPatientName || (appState.patients[0]?.name || ""));

    openModal(existing ? `Edit Medical Record — ${existing.id}` : "Add Electronic Medical Record", `
        <form id="recordModalForm" novalidate>
            <input type="hidden" name="id" value="${existing ? escapeHtml(existing.id) : ""}">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Patient *</label>
                    <select name="patientName" class="select-control">
                        ${appState.patients.map(p => `<option value="${escapeHtml(p.name)}" ${selPt === p.name ? "selected" : ""}>${escapeHtml(p.name)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Attending Physician *</label>
                    <select name="doctorName" class="select-control">
                        ${appState.doctors.map(d => `<option value="${escapeHtml(d.name)}" ${existing && existing.doctorName === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Department *</label>
                    <select name="department" class="select-control">
                        ${appState.departments.map(d => `<option value="${escapeHtml(d.name)}" ${existing && existing.department === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Date of Evaluation *</label>
                    <input type="date" name="date" class="input-control" value="${existing ? escapeHtml(existing.date) : "2026-11-26"}" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Clinical Diagnosis *</label>
                    <input type="text" name="diagnosis" class="input-control" value="${existing ? escapeHtml(existing.diagnosis) : ""}" placeholder="Primary & secondary clinical diagnosis" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Prescriptions (Rx) *</label>
                    <input type="text" name="prescription" class="input-control" value="${existing ? escapeHtml(existing.prescription) : ""}" placeholder="Medication name, dosage, frequency" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Laboratory &amp; Imaging Results *</label>
                    <input type="text" name="labResults" class="input-control" value="${existing ? escapeHtml(existing.labResults) : ""}" placeholder="Biomarkers, blood panel, MRI/CT findings" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Physician Clinical Notes</label>
                    <textarea name="notes" rows="2" class="input-control">${existing ? escapeHtml(existing.notes) : ""}</textarea>
                </div>
            </div>
            <div id="modalFormError" class="form-error" style="margin-top:8px;"></div>
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" data-close-modal="true">Cancel</button>
                <button type="submit" class="btn btn-primary">${existing ? "Save Record" : "Create EMR Entry"}</button>
            </div>
        </form>
    `);
}

function openInvoiceModal(invId = null) {
    const existing = invId ? appState.invoices.find(i => i.id === invId) : null;
    openModal(existing ? `Edit Invoice — ${existing.id}` : "Generate Patient Invoice", `
        <form id="invoiceModalForm" novalidate>
            <input type="hidden" name="id" value="${existing ? escapeHtml(existing.id) : ""}">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Patient *</label>
                    <select name="patientName" class="select-control">
                        ${appState.patients.map(p => `<option value="${escapeHtml(p.name)}" ${existing && existing.patientName === p.name ? "selected" : ""}>${escapeHtml(p.name)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Department *</label>
                    <select name="department" class="select-control">
                        ${appState.departments.map(d => `<option value="${escapeHtml(d.name)}" ${existing && existing.department === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Clinical Service Description *</label>
                    <input type="text" name="service" class="input-control" value="${existing ? escapeHtml(existing.service) : ""}" placeholder="e.g. Diagnostic Imaging & Specialist Consultation" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Total Amount ($) *</label>
                    <input type="number" name="amount" min="1" class="input-control" value="${existing ? existing.amount : ""}" placeholder="1250" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Billing Date *</label>
                    <input type="date" name="date" class="input-control" value="${existing ? escapeHtml(existing.date) : "2026-11-26"}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Payment Method *</label>
                    <input type="text" name="method" class="input-control" value="${existing ? escapeHtml(existing.method) : "Insurance (BlueCross PPO)"}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Payment Status *</label>
                    <select name="status" class="select-control">
                        ${["Paid", "Pending", "Overdue"].map(s => `<option value="${s}" ${existing && existing.status === s ? "selected" : ""}>${s}</option>`).join("")}
                    </select>
                </div>
            </div>
            <div id="modalFormError" class="form-error" style="margin-top:8px;"></div>
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" data-close-modal="true">Cancel</button>
                <button type="submit" class="btn btn-primary">${existing ? "Update Invoice" : "Issue Invoice"}</button>
            </div>
        </form>
    `);
}

function openStaffModal(staffId = null) {
    const existing = staffId ? appState.staff.find(s => s.id === staffId) : null;
    openModal(existing ? `Edit Staff — ${existing.name}` : "Add Hospital Staff Member", `
        <form id="staffModalForm" novalidate>
            <input type="hidden" name="id" value="${existing ? escapeHtml(existing.id) : ""}">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Full Name *</label>
                    <input type="text" name="name" class="input-control" value="${existing ? escapeHtml(existing.name) : ""}" placeholder="e.g. Hannah Brooks, RN" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Job Role / Title *</label>
                    <input type="text" name="role" class="input-control" value="${existing ? escapeHtml(existing.role) : ""}" placeholder="e.g. Senior ICU Nurse" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Assigned Department *</label>
                    <select name="department" class="select-control">
                        ${appState.departments.map(d => `<option value="${escapeHtml(d.name)}" ${existing && existing.department === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Working Shift *</label>
                    <select name="shift" class="select-control">
                        ${["Morning (07:00 - 15:00)", "Day (08:00 - 16:00)", "Evening (14:00 - 22:00)", "Night (19:00 - 07:00)"].map(sh => `<option value="${sh}" ${existing && existing.shift === sh ? "selected" : ""}>${sh}</option>`).join("")}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Phone Number *</label>
                    <input type="text" name="phone" class="input-control" value="${existing ? escapeHtml(existing.phone) : ""}" placeholder="+1 (212) 555-0899" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email Address *</label>
                    <input type="email" name="email" class="input-control" value="${existing ? escapeHtml(existing.email) : ""}" placeholder="staff@medcore-hospital.org" required>
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Account Status *</label>
                    <select name="status" class="select-control">
                        ${["Active", "On Leave", "Inactive"].map(s => `<option value="${s}" ${existing && existing.status === s ? "selected" : ""}>${s}</option>`).join("")}
                    </select>
                </div>
            </div>
            <div id="modalFormError" class="form-error" style="margin-top:8px;"></div>
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" data-close-modal="true">Cancel</button>
                <button type="submit" class="btn btn-primary">${existing ? "Update Staff" : "Add Staff Member"}</button>
            </div>
        </form>
    `);
}

/* ==========================================================================
   GLOBAL SEARCH BAR LOGIC
   ========================================================================== */
function handleGlobalSearch(query) {
    const dropdown = document.getElementById("globalSearchResults");
    const clearBtn = document.getElementById("clearGlobalSearchBtn");
    const q = query.trim().toLowerCase();

    clearBtn.classList.toggle("hidden", !q);
    if (!q) {
        dropdown.classList.add("hidden");
        return;
    }

    const matchedPatients = appState.patients.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)).slice(0, 3);
    const matchedDoctors = appState.doctors.filter(d => d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q)).slice(0, 3);
    const matchedApts = appState.appointments.filter(a => a.patientName.toLowerCase().includes(q) || a.type.toLowerCase().includes(q)).slice(0, 3);
    const matchedInvoices = appState.invoices.filter(i => i.id.toLowerCase().includes(q) || i.patientName.toLowerCase().includes(q)).slice(0, 2);

    let html = "";
    if (matchedPatients.length) {
        html += `<div class="search-group-title">Patients</div>`;
        html += matchedPatients.map(p => `
            <button class="search-result-item" data-search-jump="patients" data-search-id="${p.id}">
                <span><strong>${escapeHtml(p.name)}</strong> (${escapeHtml(p.id)})</span>
                <span class="badge ${getStatusBadgeClass(p.status)}">${escapeHtml(p.status)}</span>
            </button>
        `).join("");
    }
    if (matchedDoctors.length) {
        html += `<div class="search-group-title">Doctors</div>`;
        html += matchedDoctors.map(d => `
            <button class="search-result-item" data-search-jump="doctors" data-search-id="${d.id}">
                <span><strong>${escapeHtml(d.name)}</strong> — ${escapeHtml(d.specialty)}</span>
                <span class="text-xs text-muted">${escapeHtml(d.department)}</span>
            </button>
        `).join("");
    }
    if (matchedApts.length) {
        html += `<div class="search-group-title">Appointments</div>`;
        html += matchedApts.map(a => `
            <button class="search-result-item" data-search-jump="appointments" data-search-id="${a.id}">
                <span><strong>${escapeHtml(a.patientName)}</strong> (${escapeHtml(a.type)})</span>
                <span class="text-xs text-muted">${escapeHtml(a.date)}</span>
            </button>
        `).join("");
    }
    if (matchedInvoices.length) {
        html += `<div class="search-group-title">Invoices</div>`;
        html += matchedInvoices.map(i => `
            <button class="search-result-item" data-search-jump="billing" data-search-id="${i.id}">
                <span><strong>${escapeHtml(i.id)}</strong> — ${escapeHtml(i.patientName)}</span>
                <span class="font-semibold">${formatCurrency(i.amount)}</span>
            </button>
        `).join("");
    }

    if (!html) {
        html = `<div style="padding:16px;text-align:center;" class="text-muted text-sm">No matching records for "${escapeHtml(query)}"</div>`;
    }

    dropdown.innerHTML = html;
    dropdown.classList.remove("hidden");
}

/* ==========================================================================
   EVENT DELEGATION & INTERACTION HANDLERS
   ========================================================================== */
function bindShellEvents() {
    // Sidebar navigation
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(btn => {
        btn.addEventListener("click", () => {
            navigateTo(btn.getAttribute("data-page"));
        });
    });

    // Mobile sidebar open/close
    document.getElementById("openSidebarBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.add("open");
        document.getElementById("sidebarOverlay").classList.add("active");
    });
    document.getElementById("closeSidebarBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebarOverlay").classList.remove("active");
    });
    document.getElementById("sidebarOverlay").addEventListener("click", () => {
        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebarOverlay").classList.remove("active");
    });

    // Quick buttons in shell
    document.getElementById("topQuickAppointmentBtn").addEventListener("click", () => openAppointmentModal());
    document.getElementById("quickBookEmergencyBtn").addEventListener("click", () => openPatientModal());

    // Global search
    const searchInput = document.getElementById("globalSearchInput");
    searchInput.addEventListener("input", e => handleGlobalSearch(e.target.value));
    document.getElementById("clearGlobalSearchBtn").addEventListener("click", () => {
        searchInput.value = "";
        handleGlobalSearch("");
    });

    // Keyboard shortcut Ctrl+K for global search
    document.addEventListener("keydown", e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            searchInput.focus();
        }
        if (e.key === "Escape") {
            closeModal();
            document.getElementById("notificationDropdown").classList.add("hidden");
            document.getElementById("profileDropdown").classList.add("hidden");
            document.getElementById("globalSearchResults").classList.add("hidden");
        }
    });

    // Notification & Profile Dropdowns
    const notifBtn = document.getElementById("notificationBtn");
    const notifMenu = document.getElementById("notificationDropdown");
    const profBtn = document.getElementById("profileMenuBtn");
    const profMenu = document.getElementById("profileDropdown");

    notifBtn.addEventListener("click", e => {
        e.stopPropagation();
        profMenu.classList.add("hidden");
        notifMenu.classList.toggle("hidden");
    });

    profBtn.addEventListener("click", e => {
        e.stopPropagation();
        notifMenu.classList.add("hidden");
        profMenu.classList.toggle("hidden");
    });

    document.getElementById("markAllReadBtn").addEventListener("click", e => {
        e.stopPropagation();
        appState.notifications.forEach(n => n.unread = false);
        saveHmsData(appState);
        renderNotificationsDropdown();
        showToast("All notifications marked as read", "success");
    });

    document.getElementById("clearNotificationsBtn").addEventListener("click", e => {
        e.stopPropagation();
        appState.notifications = [];
        saveHmsData(appState);
        renderNotificationsDropdown();
        showToast("Notification center cleared", "info");
    });

    document.getElementById("resetDemoDataBtn").addEventListener("click", () => {
        appState = resetHmsData();
        applyTheme(appState.currentUser.theme);
        profMenu.classList.add("hidden");
        renderCurrentPage();
        showToast("Sample hospital dataset restored to default", "success");
    });

    // Close modal buttons
    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", e => {
        if (e.target.id === "modalBackdrop") closeModal();
    });

    // Close dropdowns on outside click
    document.addEventListener("click", e => {
        if (!e.target.closest("#notificationDropdown") && !e.target.closest("#notificationBtn")) {
            notifMenu.classList.add("hidden");
        }
        if (!e.target.closest("#profileDropdown") && !e.target.closest("#profileMenuBtn")) {
            profMenu.classList.add("hidden");
        }
        if (!e.target.closest(".topbar-search-wrap")) {
            document.getElementById("globalSearchResults").classList.add("hidden");
        }
    });

    // Delegated clicks across entire app
    document.addEventListener("click", handleDelegatedClick);
    document.addEventListener("input", handleDelegatedInput);
    document.addEventListener("change", handleDelegatedChange);
    document.addEventListener("submit", handleDelegatedSubmit);
}

function handleDelegatedClick(e) {
    const target = e.target.closest("button, [data-nav-jump], [data-select-patient], [data-view-patient], [data-view-doctor], [data-sort-page], [data-notif-id], [data-close-modal]");
    if (!target) return;

    if (target.getAttribute("type") === "submit") {
        const form = target.closest("form");
        if (form) {
            e.preventDefault();
            processFormSubmission(form);
        }
        return;
    }

    if (target.hasAttribute("data-close-modal")) {
        closeModal();
        return;
    }

    // Notification item click
    if (target.hasAttribute("data-notif-id")) {
        const id = target.getAttribute("data-notif-id");
        const page = target.getAttribute("data-notif-page");
        const notif = appState.notifications.find(n => n.id === id);
        if (notif) notif.unread = false;
        saveHmsData(appState);
        document.getElementById("notificationDropdown").classList.add("hidden");
        navigateTo(page || "dashboard");
        return;
    }

    // Profile menu navigation items
    if (target.hasAttribute("data-nav-target")) {
        const page = target.getAttribute("data-nav-target");
        const tab = target.getAttribute("data-settings-tab");
        document.getElementById("profileDropdown").classList.add("hidden");
        navigateTo(page, { settingsTab: tab });
        return;
    }

    // Search results jump
    if (target.hasAttribute("data-search-jump")) {
        const page = target.getAttribute("data-search-jump");
        const id = target.getAttribute("data-search-id");
        document.getElementById("globalSearchResults").classList.add("hidden");
        document.getElementById("globalSearchInput").value = "";
        if (page === "patients") {
            navigateTo("patients", { patientId: id });
        } else if (page === "doctors") {
            navigateTo("doctors");
            openDoctorProfileModal(id);
        } else {
            uiState.appointments.selectedDate = "";
            navigateTo(page);
        }
        return;
    }

    // Quick page jumps
    if (target.hasAttribute("data-nav-jump")) {
        navigateTo(target.getAttribute("data-nav-jump"));
        return;
    }

    // Dashboard chart toggle
    if (target.hasAttribute("data-chart-range")) {
        uiState.dashboardChartRange = target.getAttribute("data-chart-range");
        renderCurrentPage();
        return;
    }

    // Table sorting
    if (target.hasAttribute("data-sort-page")) {
        const pageKey = target.getAttribute("data-sort-page");
        const sortKey = target.getAttribute("data-sort-key");
        const st = uiState[pageKey];
        if (st.sortBy === sortKey) {
            st.sortDir = st.sortDir === "asc" ? "desc" : "asc";
        } else {
            st.sortBy = sortKey;
            st.sortDir = "asc";
        }
        renderCurrentPage();
        return;
    }

    // Table pagination
    if (target.hasAttribute("data-page-target")) {
        const pageKey = target.getAttribute("data-page-target");
        const num = parseInt(target.getAttribute("data-page-num"), 10);
        if (!isNaN(num)) {
            uiState[pageKey].page = num;
            renderCurrentPage();
        }
        return;
    }

    // Open Add Modals
    const action = target.getAttribute("data-action");
    if (action === "open-add-patient") { openPatientModal(); return; }
    if (action === "open-add-doctor") { openDoctorModal(); return; }
    if (action === "open-add-appointment") { openAppointmentModal(); return; }
    if (action === "open-add-department") { openDepartmentModal(); return; }
    if (action === "open-add-record") { openMedicalRecordModal(); return; }
    if (action === "open-add-invoice") { openInvoiceModal(); return; }
    if (action === "open-add-staff") { openStaffModal(); return; }

    // Patient actions
    if (target.hasAttribute("data-select-patient")) {
        uiState.selectedPatientId = target.getAttribute("data-select-patient");
        renderCurrentPage();
        const prof = document.getElementById("patientProfileSection");
        if (prof) prof.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
    }
    if (target.hasAttribute("data-view-patient")) {
        const pid = target.getAttribute("data-view-patient");
        navigateTo("patients", { patientId: pid });
        return;
    }
    if (target.hasAttribute("data-edit-patient")) {
        openPatientModal(target.getAttribute("data-edit-patient"));
        return;
    }
    if (target.hasAttribute("data-delete-patient")) {
        const pid = target.getAttribute("data-delete-patient");
        appState.patients = appState.patients.filter(p => p.id !== pid);
        if (uiState.selectedPatientId === pid) uiState.selectedPatientId = null;
        saveHmsData(appState);
        renderCurrentPage();
        showToast(`Patient ${pid} deleted`, "warning");
        return;
    }
    if (target.hasAttribute("data-book-for-patient")) {
        const p = appState.patients.find(pt => pt.id === target.getAttribute("data-book-for-patient"));
        openAppointmentModal(null, p ? { patientName: p.name, doctorName: p.doctor, department: p.department } : {});
        return;
    }
    if (target.hasAttribute("data-add-record-for-patient")) {
        const p = appState.patients.find(pt => pt.id === target.getAttribute("data-add-record-for-patient"));
        openMedicalRecordModal(null, p ? p.name : null);
        return;
    }

    // Doctor actions
    if (target.hasAttribute("data-view-doctor")) {
        openDoctorProfileModal(target.getAttribute("data-view-doctor"));
        return;
    }
    if (target.hasAttribute("data-book-with-doctor")) {
        const doc = appState.doctors.find(d => d.id === target.getAttribute("data-book-with-doctor"));
        closeModal();
        openAppointmentModal(null, doc ? { doctorName: doc.name, department: doc.department } : {});
        return;
    }
    if (target.hasAttribute("data-edit-doctor")) {
        openDoctorModal(target.getAttribute("data-edit-doctor"));
        return;
    }
    if (target.hasAttribute("data-delete-doctor")) {
        const did = target.getAttribute("data-delete-doctor");
        appState.doctors = appState.doctors.filter(d => d.id !== did);
        saveHmsData(appState);
        renderCurrentPage();
        showToast(`Doctor ${did} removed`, "warning");
        return;
    }

    // Appointment actions & Calendar navigation
    if (target.hasAttribute("data-apt-status")) {
        const aid = target.getAttribute("data-apt-status");
        const newSt = target.getAttribute("data-new-status");
        const apt = appState.appointments.find(a => a.id === aid);
        if (apt) {
            apt.status = newSt;
            saveHmsData(appState);
            renderCurrentPage();
            showToast(`Appointment ${aid} marked ${newSt}`, "success");
        }
        return;
    }
    if (target.hasAttribute("data-edit-appointment")) {
        openAppointmentModal(target.getAttribute("data-edit-appointment"));
        return;
    }
    if (target.hasAttribute("data-delete-appointment")) {
        const aid = target.getAttribute("data-delete-appointment");
        appState.appointments = appState.appointments.filter(a => a.id !== aid);
        saveHmsData(appState);
        renderCurrentPage();
        showToast(`Appointment ${aid} deleted`, "warning");
        return;
    }
    if (target.hasAttribute("data-cal-date")) {
        const clickedDate = target.getAttribute("data-cal-date");
        uiState.appointments.selectedDate = uiState.appointments.selectedDate === clickedDate ? "" : clickedDate;
        uiState.appointments.page = 1;
        renderCurrentPage();
        return;
    }
    if (target.id === "clearCalendarDateBtn") {
        uiState.appointments.selectedDate = "";
        renderCurrentPage();
        return;
    }
    if (target.id === "calPrevMonthBtn") {
        uiState.appointments.calMonth--;
        if (uiState.appointments.calMonth < 0) {
            uiState.appointments.calMonth = 11;
            uiState.appointments.calYear--;
        }
        renderCurrentPage();
        return;
    }
    if (target.id === "calNextMonthBtn") {
        uiState.appointments.calMonth++;
        if (uiState.appointments.calMonth > 11) {
            uiState.appointments.calMonth = 0;
            uiState.appointments.calYear++;
        }
        renderCurrentPage();
        return;
    }
    if (target.id === "calJumpTodayBtn") {
        uiState.appointments.calYear = 2026;
        uiState.appointments.calMonth = 10;
        uiState.appointments.selectedDate = "2026-11-26";
        renderCurrentPage();
        return;
    }

    // Department actions
    if (target.hasAttribute("data-filter-dept-patients")) {
        uiState.patients.department = target.getAttribute("data-filter-dept-patients");
        uiState.patients.page = 1;
        navigateTo("patients");
        return;
    }
    if (target.hasAttribute("data-edit-department")) {
        openDepartmentModal(target.getAttribute("data-edit-department"));
        return;
    }
    if (target.hasAttribute("data-delete-department")) {
        const id = target.getAttribute("data-delete-department");
        appState.departments = appState.departments.filter(d => d.id !== id);
        saveHmsData(appState);
        renderCurrentPage();
        showToast("Department removed", "warning");
        return;
    }

    // Medical Records actions
    if (target.hasAttribute("data-view-record")) {
        const rec = appState.medicalRecords.find(r => r.id === target.getAttribute("data-view-record"));
        if (rec) {
            openModal(`Clinical Record Report — ${rec.id}`, `
                <div style="display:flex;flex-direction:column;gap:12px;font-size:13.5px;">
                    <div style="display:flex;justify-content:space-between;padding:12px;background:var(--bg-app);border-radius:var(--radius-sm);">
                        <div><strong>Patient:</strong> ${escapeHtml(rec.patientName)}</div>
                        <div><strong>Date:</strong> ${escapeHtml(rec.date)}</div>
                    </div>
                    <div><strong>Attending Physician:</strong> ${escapeHtml(rec.doctorName)} (${escapeHtml(rec.department)})</div>
                    <div><strong>Diagnosis:</strong> ${escapeHtml(rec.diagnosis)}</div>
                    <div><strong>Prescribed Medications (Rx):</strong> ${escapeHtml(rec.prescription)}</div>
                    <div><strong>Laboratory &amp; Diagnostic Results:</strong> ${escapeHtml(rec.labResults)}</div>
                    <div><strong>Clinical Notes:</strong> ${escapeHtml(rec.notes)}</div>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn btn-primary" data-close-modal="true">Done</button>
                </div>
            `);
        }
        return;
    }
    if (target.hasAttribute("data-edit-record")) {
        openMedicalRecordModal(target.getAttribute("data-edit-record"));
        return;
    }
    if (target.hasAttribute("data-delete-record")) {
        const id = target.getAttribute("data-delete-record");
        appState.medicalRecords = appState.medicalRecords.filter(r => r.id !== id);
        saveHmsData(appState);
        renderCurrentPage();
        showToast(`Medical record ${id} deleted`, "warning");
        return;
    }

    // Billing actions
    if (target.hasAttribute("data-mark-invoice-paid")) {
        const id = target.getAttribute("data-mark-invoice-paid");
        const inv = appState.invoices.find(i => i.id === id);
        if (inv) {
            inv.status = "Paid";
            saveHmsData(appState);
            renderCurrentPage();
            showToast(`Invoice ${id} marked as Paid`, "success");
        }
        return;
    }
    if (target.hasAttribute("data-edit-invoice")) {
        openInvoiceModal(target.getAttribute("data-edit-invoice"));
        return;
    }
    if (target.hasAttribute("data-delete-invoice")) {
        const id = target.getAttribute("data-delete-invoice");
        appState.invoices = appState.invoices.filter(i => i.id !== id);
        saveHmsData(appState);
        renderCurrentPage();
        showToast(`Invoice ${id} deleted`, "warning");
        return;
    }

    // Staff actions
    if (target.hasAttribute("data-edit-staff")) {
        openStaffModal(target.getAttribute("data-edit-staff"));
        return;
    }
    if (target.hasAttribute("data-delete-staff")) {
        const id = target.getAttribute("data-delete-staff");
        appState.staff = appState.staff.filter(s => s.id !== id);
        saveHmsData(appState);
        renderCurrentPage();
        showToast(`Staff member ${id} removed`, "warning");
        return;
    }

    // Settings tabs
    if (target.hasAttribute("data-settings-tab") && !target.hasAttribute("data-nav-target")) {
        uiState.settingsTab = target.getAttribute("data-settings-tab");
        renderCurrentPage();
        return;
    }

    if (target.id === "factoryResetBtn") {
        appState = resetHmsData();
        applyTheme(appState.currentUser.theme);
        renderCurrentPage();
        showToast("All system data reset to factory defaults", "success");
    }
}

function handleDelegatedInput(e) {
    const id = e.target.id;
    const val = e.target.value;
    const cursorPos = e.target.selectionStart;

    const map = {
        patientSearchInput: ["patients", "search"],
        doctorSearchInput: ["doctors", "search"],
        aptSearchInput: ["appointments", "search"],
        deptSearchInput: ["departments", "search"],
        recordSearchInput: ["records", "search"],
        billingSearchInput: ["billing", "search"],
        staffSearchInput: ["staff", "search"]
    };

    if (map[id]) {
        const [section, key] = map[id];
        uiState[section][key] = val;
        if (uiState[section].page) uiState[section].page = 1;
        renderCurrentPage();
        const el = document.getElementById(id);
        if (el) {
            el.focus();
            try { el.setSelectionRange(cursorPos, cursorPos); } catch (_) {}
        }
    }
}

function handleDelegatedChange(e) {
    const id = e.target.id;
    const val = e.target.value;

    if (id === "patientDeptFilter") { uiState.patients.department = val; uiState.patients.page = 1; renderCurrentPage(); }
    if (id === "patientStatusFilter") { uiState.patients.status = val; uiState.patients.page = 1; renderCurrentPage(); }
    if (id === "doctorDeptFilter") { uiState.doctors.department = val; renderCurrentPage(); }
    if (id === "doctorStatusFilter") { uiState.doctors.status = val; renderCurrentPage(); }
    if (id === "aptDoctorFilter") { uiState.appointments.doctor = val; uiState.appointments.page = 1; renderCurrentPage(); }
    if (id === "aptDeptFilter") { uiState.appointments.department = val; uiState.appointments.page = 1; renderCurrentPage(); }
    if (id === "aptStatusFilter") { uiState.appointments.status = val; uiState.appointments.page = 1; renderCurrentPage(); }
    if (id === "recordPatientFilter") { uiState.records.patientId = val; uiState.records.page = 1; renderCurrentPage(); }
    if (id === "recordDeptFilter") { uiState.records.department = val; uiState.records.page = 1; renderCurrentPage(); }
    if (id === "billingStatusFilter") { uiState.billing.status = val; uiState.billing.page = 1; renderCurrentPage(); }
    if (id === "staffStatusFilter") { uiState.staff.status = val; uiState.staff.page = 1; renderCurrentPage(); }

    if (e.target.hasAttribute("data-change-apt-status")) {
        const aid = e.target.getAttribute("data-change-apt-status");
        const apt = appState.appointments.find(a => a.id === aid);
        if (apt) {
            apt.status = val;
            saveHmsData(appState);
            renderCurrentPage();
            showToast(`Appointment ${aid} status updated to ${val}`, "success");
        }
    }
}

function handleDelegatedSubmit(e) {
    e.preventDefault();
    processFormSubmission(e.target);
}

function processFormSubmission(form) {
    if (!form) return;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const errEl = document.getElementById("modalFormError");

    // 1. Patient Modal Form
    if (form.id === "patientModalForm") {
        if (!data.name?.trim() || !data.age || !data.phone?.trim()) {
            if (errEl) errEl.textContent = "Please fill in all required fields (Name, Age, Phone).";
            return;
        }
        if (data.id) {
            const idx = appState.patients.findIndex(p => p.id === data.id);
            if (idx > -1) {
                appState.patients[idx] = { ...appState.patients[idx], ...data, age: Number(data.age) };
                showToast(`Patient ${data.name} updated successfully`, "success");
            }
        } else {
            const newId = "PT-" + (1000 + appState.patients.length + 1);
            appState.patients.unshift({
                id: newId,
                name: data.name.trim(),
                age: Number(data.age),
                gender: data.gender,
                bloodType: data.bloodType,
                department: data.department,
                doctor: data.doctor,
                status: data.status,
                admittedDate: "2026-11-26",
                phone: data.phone.trim(),
                email: data.email || "patient@medcore.org",
                address: data.address || "New York, NY",
                emergencyContact: "On File",
                allergies: data.allergies || "None Known",
                chronicConditions: data.chronicConditions || "General Evaluation",
                vitals: { bp: "120/80 mmHg", hr: "75 bpm", temp: "98.6 °F", spo2: "99%" }
            });
            uiState.selectedPatientId = newId;
            showToast(`New patient ${data.name} registered (${newId})`, "success");
        }
        saveHmsData(appState);
        closeModal();
        renderCurrentPage();
        return;
    }

    // 2. Doctor Modal Form
    if (form.id === "doctorModalForm") {
        if (!data.name?.trim() || !data.specialty?.trim() || !data.email?.trim()) {
            if (errEl) errEl.textContent = "Please enter Doctor Name, Specialty, and Email.";
            return;
        }
        const scheduleArr = String(data.schedule || "").split(",").map(s => s.trim()).filter(Boolean);
        if (data.id) {
            const idx = appState.doctors.findIndex(d => d.id === data.id);
            if (idx > -1) {
                appState.doctors[idx] = {
                    ...appState.doctors[idx],
                    ...data,
                    fee: Number(data.fee || 200),
                    schedule: scheduleArr
                };
                showToast(`${data.name} profile updated`, "success");
            }
        } else {
            const newId = "DOC-" + (200 + appState.doctors.length + 1);
            appState.doctors.push({
                id: newId,
                name: data.name.trim(),
                specialty: data.specialty.trim(),
                department: data.department,
                status: data.status,
                experience: data.experience || "8 yrs",
                patientsTreated: 120,
                rating: 4.9,
                fee: Number(data.fee || 220),
                email: data.email.trim(),
                phone: data.phone || "+1 (212) 555-0100",
                schedule: scheduleArr.length ? scheduleArr : ["Mon 09:00-17:00"],
                bio: data.bio || "Board-certified specialist at MedCore Enterprise Medical Center."
            });
            showToast(`${data.name} added to medical staff`, "success");
        }
        saveHmsData(appState);
        closeModal();
        renderCurrentPage();
        return;
    }

    // 3. Appointment Modal Form
    if (form.id === "appointmentModalForm") {
        if (!data.type?.trim() || !data.date || !data.time) {
            if (errEl) errEl.textContent = "Please specify consultation reason, date, and time.";
            return;
        }
        const ptObj = appState.patients.find(p => p.name === data.patientName);
        const docObj = appState.doctors.find(d => d.name === data.doctorName);
        if (data.id) {
            const idx = appState.appointments.findIndex(a => a.id === data.id);
            if (idx > -1) {
                appState.appointments[idx] = {
                    ...appState.appointments[idx],
                    ...data,
                    patientId: ptObj ? ptObj.id : "PT-1001",
                    doctorId: docObj ? docObj.id : "DOC-201"
                };
                showToast(`Appointment ${data.id} updated`, "success");
            }
        } else {
            const newId = "APT-" + (3000 + appState.appointments.length + 1);
            appState.appointments.unshift({
                id: newId,
                patientId: ptObj ? ptObj.id : "PT-1001",
                patientName: data.patientName,
                doctorId: docObj ? docObj.id : "DOC-201",
                doctorName: data.doctorName,
                department: data.department,
                date: data.date,
                time: data.time,
                type: data.type.trim(),
                status: data.status,
                notes: data.notes || ""
            });
            appState.notifications.unshift({
                id: "N-" + Date.now(),
                title: "New Appointment Scheduled",
                message: `${data.patientName} booked with ${data.doctorName} on ${data.date} at ${data.time}.`,
                time: "Just now",
                unread: true,
                targetPage: "appointments"
            });
            showToast(`Appointment ${newId} booked for ${data.patientName}`, "success");
        }
        saveHmsData(appState);
        closeModal();
        renderCurrentPage();
        return;
    }

    // 4. Department Modal Form
    if (form.id === "departmentModalForm") {
        if (!data.name?.trim() || !data.head?.trim() || !data.description?.trim()) {
            if (errEl) errEl.textContent = "Please fill in Department Name, Head, and Description.";
            return;
        }
        if (data.id) {
            const idx = appState.departments.findIndex(d => d.id === data.id);
            if (idx > -1) {
                appState.departments[idx] = {
                    ...appState.departments[idx],
                    ...data,
                    bedsTotal: Number(data.bedsTotal),
                    bedsOccupied: Number(data.bedsOccupied)
                };
                showToast(`Department ${data.name} updated`, "success");
            }
        } else {
            appState.departments.push({
                id: "DEPT-0" + (appState.departments.length + 1),
                name: data.name.trim(),
                head: data.head.trim(),
                description: data.description.trim(),
                patientsCount: 64,
                bedsTotal: Number(data.bedsTotal || 30),
                bedsOccupied: Number(data.bedsOccupied || 15),
                location: data.location || "Building A",
                status: "Active",
                color: "#0284c7"
            });
            showToast(`Department ${data.name} created`, "success");
        }
        saveHmsData(appState);
        closeModal();
        renderCurrentPage();
        return;
    }

    // 5. Medical Record Modal Form
    if (form.id === "recordModalForm") {
        if (!data.diagnosis?.trim() || !data.prescription?.trim() || !data.labResults?.trim()) {
            if (errEl) errEl.textContent = "Diagnosis, Prescription, and Lab Results are required.";
            return;
        }
        const ptObj = appState.patients.find(p => p.name === data.patientName);
        if (data.id) {
            const idx = appState.medicalRecords.findIndex(r => r.id === data.id);
            if (idx > -1) {
                appState.medicalRecords[idx] = { ...appState.medicalRecords[idx], ...data };
                showToast(`Medical record ${data.id} updated`, "success");
            }
        } else {
            const newId = "REC-" + (4000 + appState.medicalRecords.length + 1);
            appState.medicalRecords.unshift({
                id: newId,
                patientId: ptObj ? ptObj.id : "PT-1001",
                patientName: data.patientName,
                doctorName: data.doctorName,
                department: data.department,
                date: data.date,
                diagnosis: data.diagnosis.trim(),
                prescription: data.prescription.trim(),
                labResults: data.labResults.trim(),
                notes: data.notes || ""
            });
            showToast(`Medical record ${newId} saved`, "success");
        }
        saveHmsData(appState);
        closeModal();
        renderCurrentPage();
        return;
    }

    // 6. Invoice Modal Form
    if (form.id === "invoiceModalForm") {
        if (!data.service?.trim() || !data.amount || Number(data.amount) <= 0) {
            if (errEl) errEl.textContent = "Please provide a valid Service Description and Amount.";
            return;
        }
        const ptObj = appState.patients.find(p => p.name === data.patientName);
        if (data.id) {
            const idx = appState.invoices.findIndex(i => i.id === data.id);
            if (idx > -1) {
                appState.invoices[idx] = { ...appState.invoices[idx], ...data, amount: Number(data.amount) };
                showToast(`Invoice ${data.id} updated`, "success");
            }
        } else {
            const newId = "INV-" + (5000 + appState.invoices.length + 1);
            appState.invoices.unshift({
                id: newId,
                patientId: ptObj ? ptObj.id : "PT-1001",
                patientName: data.patientName,
                department: data.department,
                service: data.service.trim(),
                date: data.date,
                amount: Number(data.amount),
                method: data.method,
                status: data.status
            });
            showToast(`Invoice ${newId} created (${formatCurrency(data.amount)})`, "success");
        }
        saveHmsData(appState);
        closeModal();
        renderCurrentPage();
        return;
    }

    // 7. Staff Modal Form
    if (form.id === "staffModalForm") {
        if (!data.name?.trim() || !data.role?.trim() || !data.email?.trim()) {
            if (errEl) errEl.textContent = "Please enter Employee Name, Job Role, and Email.";
            return;
        }
        if (data.id) {
            const idx = appState.staff.findIndex(s => s.id === data.id);
            if (idx > -1) {
                appState.staff[idx] = { ...appState.staff[idx], ...data };
                showToast(`Staff member ${data.name} updated`, "success");
            }
        } else {
            const newId = "STF-" + (600 + appState.staff.length + 1);
            appState.staff.unshift({
                id: newId,
                name: data.name.trim(),
                role: data.role.trim(),
                department: data.department,
                shift: data.shift,
                phone: data.phone || "+1 (212) 555-0800",
                email: data.email.trim(),
                joinedDate: "2026-11-26",
                status: data.status
            });
            showToast(`Staff member ${data.name} added`, "success");
        }
        saveHmsData(appState);
        closeModal();
        renderCurrentPage();
        return;
    }

    // 8. Settings Forms
    if (form.id === "hospitalSettingsForm") {
        appState.hospitalInfo = { ...appState.hospitalInfo, ...data, bedCapacity: Number(data.bedCapacity) };
        saveHmsData(appState);
        renderCurrentPage();
        showToast("Hospital configuration saved", "success");
        return;
    }
    if (form.id === "profileSettingsForm") {
        appState.currentUser = { ...appState.currentUser, ...data };
        saveHmsData(appState);
        renderCurrentPage();
        showToast("User profile updated", "success");
        return;
    }
    if (form.id === "preferencesSettingsForm") {
        appState.currentUser.theme = data.theme;
        appState.currentUser.emailAlerts = form.querySelector('[name="emailAlerts"]').checked;
        appState.currentUser.smsAlerts = form.querySelector('[name="smsAlerts"]').checked;
        applyTheme(appState.currentUser.theme);
        saveHmsData(appState);
        renderCurrentPage();
        showToast("System preferences applied", "success");
        return;
    }
    if (form.id === "accountSecurityForm") {
        if (!data.newPass || data.newPass.length < 6 || data.newPass !== data.confirmPass) {
            showToast("Passwords must match and be at least 6 characters", "danger");
            return;
        }
        form.reset();
        showToast("Security credentials updated successfully", "success");
    }
}

document.addEventListener("DOMContentLoaded", initApp);
