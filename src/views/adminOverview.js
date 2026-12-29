// Page « Vue d'ensemble » de l'administration. Reçoit la réponse de GET /api/admin/overview
// et rend du HTML. Aucun chiffre n'est inventé : une valeur absente s'affiche « — ».
import { escapeHtml } from '../utils/dom.js';

const PERIODS = [
  ['7d', '7 jours'],
  ['30d', '30 jours'],
  ['90d', '90 jours'],
  ['12m', '12 mois']
];
const CLASS_ORDER = ['6eme', '5eme', '4eme', '3eme', 'seconde', 'premiere', 'terminale'];
const CLASS_LABELS = { '6eme': '6ème', '5eme': '5ème', '4eme': '4ème', '3eme': '3ème', seconde: 'Seconde', premiere: 'Première', terminale: 'Terminale' };
const PROVIDER_LABELS = { moneriz: 'Moneriz', moneroo: 'Moneroo' };
const KIND_LABELS = { lesson: 'Leçon', td: 'TD', annale: 'Annale', quiz: 'Quiz', other: 'Autre' };
const STATUS_LABELS = { NEW: 'Nouveau', IN_PROGRESS: 'En cours', FIXED: 'Corrigé' };
const EMPTY = '<p class="muted adm-empty">Aucune donnée sur cette période.</p>';

const num = (n) => Number(n || 0).toLocaleString('fr-FR');
const fcfa = (n) => `${num(n)} F`;

function formatDate(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
}

function kpi(value, label, sub = '') {
  return `<div class="adm-card adm-kpi"><div class="adm-kpi-value">${value}</div><div class="adm-kpi-label">${escapeHtml(label)}</div>${sub ? `<div class="adm-kpi-sub">${sub}</div>` : ''}</div>`;
}

function chart(title, series, { money = false, tone = 'coral' } = {}) {
  const points = Array.isArray(series) ? series : [];
  const max = points.reduce((m, p) => Math.max(m, Number(p.value) || 0), 0);
  const dense = points.length > 12;
  const alt = `${title} : ${points.map((p) => `${p.label} ${num(p.value)}`).join(', ')}`;
  const bars = points
    .map((p, i) => {
      const v = Number(p.value) || 0;
      const h = max > 0 ? Math.max(4, Math.round((v / max) * 130)) : 4;
      const showLabel = !dense || i % 5 === 0 || i === points.length - 1;
      const shown = money && v >= 10000 ? `${Math.round(v / 1000)}k` : num(v);
      return `<div class="adm-bar-col" title="${escapeHtml(`${p.label} : ${money ? fcfa(v) : num(v)}`)}"><span class="adm-bar-val">${dense ? '' : shown}</span><div class="adm-bar" style="height:${h}px"></div><span class="adm-bar-label">${showLabel ? escapeHtml(p.label) : ''}</span></div>`;
    })
    .join('');
  return `<section class="adm-card"><h2>${escapeHtml(title)}</h2><div class="adm-bars adm-bars--${tone}" role="img" aria-label="${escapeHtml(alt)}">${bars}</div></section>`;
}

function distribution(title, items) {
  if (!items.length) return `<section class="adm-card"><h2>${escapeHtml(title)}</h2>${EMPTY}</section>`;
  const max = items.reduce((m, i) => Math.max(m, i.count), 0);
  const rows = items
    .map((i) => `<div class="adm-dist-row"><span class="adm-dist-label">${escapeHtml(i.label)}</span><span class="adm-dist-track"><span class="adm-dist-fill" style="width:${max > 0 ? Math.round((i.count / max) * 100) : 0}%"></span></span><span class="adm-dist-val">${num(i.count)}</span></div>`)
    .join('');
  return `<section class="adm-card"><h2>${escapeHtml(title)}</h2><div class="adm-dist">${rows}</div></section>`;
}

function listCard(title, head, rows) {
  if (!rows.length) return `<section class="adm-card"><h2>${escapeHtml(title)}</h2>${EMPTY}</section>`;
  const th = head.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join('');
  const body = rows.map((cells) => `<tr>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
  return `<section class="adm-card"><h2>${escapeHtml(title)}</h2><div class="table-wrap"><table class="data-table"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div></section>`;
}

export function renderOverviewPanel(data, requestedPeriod = '30d') {
  // Les libellés suivent les données reçues : une réponse tardive d'une autre période ne ment pas.
  const period = data?.period || requestedPeriod;
  const k = data?.kpis || {};
  const rev = k.revenue || { gross: 0, commission: 0, net: 0 };
  const periodLabel = (PERIODS.find(([v]) => v === period) || PERIODS[1])[1];
  const conversion = Number.isFinite(k.conversionPercent) ? `${String(k.conversionPercent).replace('.', ',')} %` : '—';

  const byClass = (data?.byClass || [])
    .map((r) => ({ label: CLASS_LABELS[r.classId] || r.classId, count: r.count, order: CLASS_ORDER.indexOf(r.classId) }))
    .sort((a, b) => (a.order < 0 ? 99 : a.order) - (b.order < 0 ? 99 : b.order));
  const bySeries = (data?.terminaleBySeries || []).map((r) => ({ label: r.series, count: r.count }));

  const options = PERIODS.map(([v, l]) => `<option value="${v}" ${v === period ? 'selected' : ''}>${l}</option>`).join('');

  return `
    <div class="adm-overview">
      <div class="adm-toolbar">
        <label for="admin-overview-period">Période des graphiques</label>
        <select id="admin-overview-period" class="select">${options}</select>
      </div>
      <div class="adm-kpis">
        ${kpi(num(k.students), 'Élèves inscrits')}
        ${kpi(num(k.activePasses), 'Abonnés Pass actifs')}
        ${kpi(num(k.signups), `Inscriptions (${periodLabel})`)}
        ${kpi(fcfa(rev.net), `Revenus nets (${periodLabel})`, `Revenus bruts ${fcfa(rev.gross)} · Commission (5 %) ${fcfa(rev.commission)} · Net ${fcfa(rev.net)}`)}
        ${kpi(conversion, 'Conversion Gratuit → Pass')}
        ${kpi(num(k.questionsToday), 'Questions à l’assistant aujourd’hui')}
        ${kpi(num(k.openReports), 'Signalements ouverts')}
      </div>
      <div class="adm-grid">
        ${chart('Revenus bruts (FCFA)', data?.revenueSeries, { money: true })}
        ${chart('Inscriptions', data?.signupSeries, { tone: 'gold' })}
        ${distribution('Élèves par classe', byClass)}
        ${distribution('Terminale par série', bySeries)}
        ${listCard(
          'Derniers paiements',
          ['Élève', 'Montant', 'Prestataire', 'Date'],
          (data?.recentPayments || []).map((p) => [escapeHtml(p.who), fcfa(p.amountFcfa), escapeHtml(PROVIDER_LABELS[p.provider] || p.provider || '—'), formatDate(p.createdAt)])
        )}
        ${listCard(
          'Nouvelles inscriptions',
          ['Élève', 'Classe', 'Date'],
          (data?.recentSignups || []).map((u) => [escapeHtml(u.who), escapeHtml(CLASS_LABELS[u.classId] || u.classId || '—'), formatDate(u.createdAt)])
        )}
        ${listCard(
          'Derniers signalements',
          ['Signalement', 'Type', 'Statut'],
          (data?.recentReports || []).map((r) => [escapeHtml(r.targetLabel), escapeHtml(KIND_LABELS[r.kind] || r.kind), escapeHtml(STATUS_LABELS[r.status] || r.status)])
        )}
      </div>
    </div>`;
}
