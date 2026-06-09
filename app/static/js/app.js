/* ══════════════════════════════════════
   HortFrut HORT — app.js
   ══════════════════════════════════════ */

// ── Tema: aplica antes do render ──────────────────────────
(function () {
  const saved = localStorage.getItem('hort-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Botão tema
  const btn = document.getElementById('themeBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('hort-theme', next);
      document.dispatchEvent(new Event('themeChanged'));
    });
  }

  // Fecha sidebar ao redimensionar para desktop
  window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('visible');
    document.body.style.overflow = '';
  }
});

  // Fecha sidebar com Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSidebar();
  });
});

// ── Sidebar mobile ────────────────────────────────────────
function toggleSidebar() {
  if (window.innerWidth > 768) {
    document.body.classList.toggle('sidebar-collapsed');
  } else {
    const isOpen = document.getElementById('sidebar').classList.contains('open');
    isOpen ? closeSidebar() : openSidebar();
  }
}

function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

// ── API helpers ───────────────────────────────────────────
async function api(url) {
  try {
    const res = await fetch(url);
    return await res.json();
  } catch (e) {
    toast('Erro ao conectar com o servidor.', 'erro');
    return {};
  }
}

async function apiPost(url, dados, method = 'POST') {
  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    return await res.json();
  } catch (e) {
    toast('Erro ao conectar com o servidor.', 'erro');
    return { erro: 'Erro de conexão' };
  }
}

// ── Toast ─────────────────────────────────────────────────
let toastTimer;
function toast(msg, tipo = 'ok') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast' + (tipo === 'erro' ? ' erro' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

// ── CSV Export ────────────────────────────────────────────
function exportCSV(dados, nomeArquivo) {
  if (!dados || !dados.length) { toast('Sem dados para exportar.', 'erro'); return; }
  const cols = Object.keys(dados[0]);
  const linhas = [cols.join(';')];
  dados.forEach(row => {
    linhas.push(cols.map(c => {
      const v = row[c] == null ? '' : String(row[c]);
      return (v.includes(';') || v.includes('"') || v.includes('\n'))
        ? `"${v.replace(/"/g, '""')}"` : v;
    }).join(';'));
  });
  const blob = new Blob(['\uFEFF' + linhas.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nomeArquivo; a.click();
  URL.revokeObjectURL(url);
  toast(`Exportado: ${nomeArquivo}`);
}

// ── Modal helpers ─────────────────────────────────────────
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  document.body.style.overflow = '';
}

