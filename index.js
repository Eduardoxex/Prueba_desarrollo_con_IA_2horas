
// ─── State ────────────────────────────────────────────────────────────────
let API_BASE = 'http://localhost:3000';

// ─── Init ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('requestInput').addEventListener('input', e => {
    document.getElementById('charCount').textContent = e.target.value.length;
  });
  loadSubmissions();
});

function applyServer() {
  API_BASE = document.getElementById('serverUrl').value.replace(/\/$/, '');
  document.getElementById('serverLabel').textContent = 'Server: ' + API_BASE.replace('http://', '');
  showToast('Connected to ' + API_BASE, 'success');
  loadSubmissions();
}

// ─── API helpers ──────────────────────────────────────────────────────────
async function api(path, opts = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Server error');
  }
  return res.json();
}

// ─── Submit request ───────────────────────────────────────────────────────
async function submitRequest() {
  const text = document.getElementById('requestInput').value.trim();
  if (text.length < 10) {
    showToast('Please enter at least 10 characters.', 'error');
    return;
  }

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Analyzing…';

  try {
    const result = await api('/process-request', {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
    document.getElementById('requestInput').value = '';
    document.getElementById('charCount').textContent = '0';
    showToast('Insight generated successfully!', 'success');
    await loadSubmissions();
    // Scroll to the new card
    document.querySelector('.insight-card')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Analyze Request';
  }
}

// ─── Load all submissions ─────────────────────────────────────────────────
async function loadSubmissions() {
  try {
    const [submissions, stats] = await fetch('/api/submissions')
      .then(res => res.json());
    renderStats(stats);
    renderDashboard(submissions);
  } catch (err) {
    document.getElementById('dashboard').innerHTML = `
      <div class="empty">
        <div class="empty-icon">⚡</div>
        <div class="empty-text">Could not reach the backend.<br>Make sure it's running and the URL above is correct.</div>
      </div>`;
  }
}

// ─── Render stats ─────────────────────────────────────────────────────────
function renderStats(stats) {
  document.getElementById('statTotal').textContent = stats.total;

  const high = stats.byPriority.find(p => p.priority === 'High');
  document.getElementById('statHigh').textContent = high ? high.count : 0;

  document.getElementById('statCategories').textContent = stats.byCategory.length;

  const neg = stats.bySentiment.find(s => s.sentiment === 'Negative');
  document.getElementById('statNeg').textContent = neg ? neg.count : 0;
}

// ─── Render dashboard ─────────────────────────────────────────────────────
function renderDashboard(submissions) {
  const el = document.getElementById('dashboard');

  if (!submissions.length) {
    el.innerHTML = `
      <div class="empty">
        <div class="empty-icon">📋</div>
        <div class="empty-text">Submit a stakeholder request to see AI-generated insights appear here.</div>
      </div>`;
    return;
  }

  el.innerHTML = `<div class="cards-wrap">${submissions.map(renderCard).join('')}</div>`;
}

function renderCard(s) {
  const date = new Date(s.created_at).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  const priorityClass = `badge-${s.priority.toLowerCase()}`;
  const sentimentClass = `badge-${s.sentiment.toLowerCase().replace(/ /g, '')}`;

  const issues = s.issues.map(i =>
    `<li>${escHtml(i)}</li>`).join('');

  const actions = s.actions.map(a =>
    `<li>${escHtml(a)}</li>`).join('');

  return `
  <div class="insight-card" id="card-${s.id}">
    <div class="card-top">
      <div>
        <div class="card-meta">
          <span class="badge badge-category">${escHtml(s.category)}</span>
          <span class="badge ${priorityClass}">${escHtml(s.priority)} Priority</span>
          <span class="badge ${sentimentClass}">${escHtml(s.sentiment)}</span>
        </div>
        <div class="card-date">${date} · #${s.id}</div>
      </div>
      <button class="btn-delete" title="Delete" onclick="deleteSubmission(${s.id})">✕</button>
    </div>
    <div class="card-body">
      <div class="card-request">"${escHtml(s.raw_input)}"</div>

      <div class="card-section-title">⚠ Key Issues Identified</div>
      <ul class="issues-list">${issues}</ul>

      <div class="card-section-title">→ Suggested Next Actions</div>
      <ul class="actions-list">${actions}</ul>
    </div>
  </div>`;
}

// ─── Delete ───────────────────────────────────────────────────────────────
async function deleteSubmission(id) {
  if (!confirm('Delete this insight?')) return;
  try {
    await api(`/api/submissions/${id}`, { method: 'DELETE' });
    document.getElementById('card-' + id)?.remove();
    showToast('Deleted.', 'success');
    await loadSubmissions(); // refresh stats
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ─── Example filler ───────────────────────────────────────────────────────
function fillExample(el) {
  const ta = document.getElementById('requestInput');
  ta.value = el.textContent.trim();
  document.getElementById('charCount').textContent = ta.value.length;
  ta.focus();
}

// ─── Toast ────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = ''; }, 3200);
}

// ─── Escape HTML ──────────────────────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}
