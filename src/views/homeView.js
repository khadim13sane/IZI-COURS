import { HOME_RESOURCE_HUBS } from '../data/curriculum.js';
import { renderIcon } from '../components/icons.js';
import { renderAnimatedHeadline, bindAnimatedHeadline } from '../components/animatedHeadline.js';
import { renderPwaInstallCard, bindPwaInstallCard } from '../components/pwaInstall.js';
import { escapeHtml } from '../utils/dom.js';
import { isAdminMode, isAdminBypassActive } from './adminView.js';
import { ANNALES_PAPERS } from '../data/annales.js';
import { getAccessToken, getCurrentUser, isCloudPassActive, getCachedCloudFeatured } from '../lib/supabase.js';
import { openAuthModal } from '../components/authModal.js';
import { renderWaveBadgeSvg, renderOrangeMoneyBadgeSvg } from '../components/landing/ui.js';

function cleanFeaturedTag(tag) {
  return String(tag || '').replace(/^Lot\s+\d+\s*[·\-–]\s*/i, '').trim();
}

function buildFeaturedCardsForClass(store, classId, rawFeatured) {
  const cls = store.getClassById(classId);
  const clsName = cls?.name || classId;
  const classLessons = store.getLessonsByFilter({ classId });

  const cloudFeat = getCachedCloudFeatured();
  const mergedRawFeatured = Array.isArray(cloudFeat) && cloudFeat.length ? [...cloudFeat, ...(rawFeatured || [])] : (rawFeatured || []);

  const matchedPinned = mergedRawFeatured
    .filter((item) => {
      const lesson = item.lessonId ? store.getLessonById(item.lessonId) : null;
      return lesson ? lesson.classId === classId : item.classId === classId;
    })
    .map((item) => ({
      ...item,
      tag: cleanFeaturedTag(item.tag),
      href: item.href || `#/lecon/${encodeURIComponent(item.lessonId)}`
    }));

  const cards = matchedPinned.slice(0, 3);
  const usedLessonIds = new Set(cards.map((c) => c.lessonId).filter(Boolean));

  // Fallback varié (1 TD, 1 Annale, 1 Quiz) si la classe n'a pas encore 3 éléments épinglés
  if (cards.length < 3) {
    const tdLesson = classLessons.find((l) => l.exercises?.length && !usedLessonIds.has(l.id)) || classLessons[0];
    if (tdLesson) {
      usedLessonIds.add(tdLesson.id);
      const subjName = store.getSubjectById(tdLesson.subjectId)?.name || tdLesson.subjectId;
      cards.push({
        id: `fallback-td-${tdLesson.id}`,
        tag: `TD · ${clsName} ${subjName}`,
        title: `TD : ${tdLesson.title}`,
        description: 'Exercices guidés et problèmes de synthèse imprimables avec corrigés détaillés.',
        image: './assets/images/offline-study.jpg',
        imageAlt: `Travaux dirigés ${tdLesson.title}`,
        href: `#/td/${encodeURIComponent(tdLesson.id)}`
      });
    }
  }

  if (cards.length < 3) {
    const examType = classId === 'terminale' || classId === 'tle' || classId === '1ere' ? 'Baccalauréat' : 'BFEM';
    const annale = ANNALES_PAPERS.find((p) => p.exam === examType) || ANNALES_PAPERS[0];
    if (annale) {
      cards.push({
        id: `fallback-annale-${annale.id}`,
        tag: `Annale · ${annale.exam} ${annale.year}`,
        title: annale.title,
        description: annale.description,
        image: './assets/images/exam-prep.jpg',
        imageAlt: annale.title,
        href: `#/annales/${encodeURIComponent(annale.id)}`
      });
    }
  }

  if (cards.length < 3) {
    const quizLesson = classLessons.find((l) => l.quiz?.length && !usedLessonIds.has(l.id)) || classLessons.find((l) => l.quiz?.length);
    if (quizLesson) {
      const subjName = store.getSubjectById(quizLesson.subjectId)?.name || quizLesson.subjectId;
      cards.push({
        id: `fallback-quiz-${quizLesson.id}`,
        tag: `Quiz · ${clsName} ${subjName}`,
        title: `Quiz rapide : ${quizLesson.title}`,
        description: `${quizLesson.quiz.length} questions d'auto-évaluation pour tester tes réflexes.`,
        image: './assets/images/hero-students.jpg',
        imageAlt: `Quiz ${quizLesson.title}`,
        href: `#/lecon/${encodeURIComponent(quizLesson.id)}?vue=quiz`
      });
    }
  }

  return cards.slice(0, 3);
}

function getExamCountdownInfo(classId) {
  if (classId !== '3eme' && classId !== 'terminale') return null;
  const now = new Date();
  const isBfem = classId === '3eme';
  const month = isBfem ? 6 : 6; // juillet (0-indexed = 6)
  const day = isBfem ? 15 : 1;
  let target = new Date(now.getFullYear(), month, day);
  if (target <= now) {
    target = new Date(now.getFullYear() + 1, month, day);
  }
  const daysLeft = Math.max(1, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
  return {
    examName: isBfem ? 'BFEM' : 'BAC',
    daysLeft,
    targetYear: target.getFullYear()
  };
}

export function renderHomeView(store) {
  const state = store.getState();
  const { classes, subjects, featured, offlineIds, profile } = state;
  const activeClass = store.getClassById(profile?.classId || '3eme') || classes[0];
  const activeSubjects = (activeClass?.subjects || [])
    .map((sid) => store.getSubjectById(sid))
    .filter(Boolean);
  const countdown = getExamCountdownInfo(activeClass?.id);
  const offlineKb = (offlineIds || []).reduce(
    (sum, id) => sum + store.estimateLessonKb(store.getLessonById(id)),
    0
  );

  return `
    <section class="hero-section">
      <div class="container">
        <div class="hero-card">
          <div class="stack-md">
            <div class="cluster">
              <span class="badge badge-violet">Collège et Lycée · Sénégal</span>
              <span class="badge badge-coral">Conforme au programme officiel · Sénégal</span>
            </div>
            ${renderAnimatedHeadline()}
            <p class="hero-subtitle">
              Retrouve tes leçons de la 6ème à la Terminale, des exercices corrigés étape par étape et des quiz d’entraînement dans un espace clair, adapté au mobile et enrichi progressivement.
            </p>
            <div class="hero-actions">
              <a href="#choisis-ta-classe" class="btn btn-primary" id="cta-choose-class">Choisir une classe</a>
              <a href="#bloc-parcours" class="btn btn-outline" id="cta-discover-journey">Découvrir le parcours</a>
            </div>
          </div>

          <div class="hero-media">
            <img
              src="./assets/images/hero-students.jpg"
              alt="Deux élèves sénégalais souriants révisant ensemble avec des cahiers, une règle et une tablette"
              width="800"
              height="600"
            />
            <div class="hero-media-caption">
              <span>Aperçu · 3ème Maths : Racine carrée (14 exercices corrigés)</span>
              <a href="#/lecon/3eme-maths-01-racine-carree" class="btn btn-primary btn-sm">Ouvrir la leçon</a>
            </div>
          </div>
        </div>

        <div class="stats-strip" aria-label="Repères de la plateforme">
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('school', { size: 22 })}</div>
            <div>
              <div class="stat-value">${classes.length} classes</div>
              <div class="stat-label">De la 6ème à la Terminale</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('books', { size: 22 })}</div>
            <div>
              <div class="stat-value">${subjects.length} matières</div>
              <div class="stat-label">Cours intégrés progressivement</div>
            </div>
          </div>
          <a href="#/compte" class="stat-card" style="text-decoration:none;">
            <div class="stat-icon" aria-hidden="true">${renderIcon('wifi', { size: 22 })}</div>
            <div>
              <div class="stat-value">Lecture hors ligne</div>
              <div class="stat-label">${offlineIds.length} ressource${offlineIds.length > 1 ? 's' : ''} · ~${offlineKb} Ko</div>
            </div>
          </a>
        </div>

        ${renderPwaInstallCard()}

        <div class="my-class-strip" id="my-class-strip">
          <div class="my-class-subjects">
            <div class="cluster" style="justify-content:space-between;">
              <strong>Ma classe : ${escapeHtml(profile?.seriesLabel || activeClass?.name || '3ème')} — Tes matières</strong>
              <a href="#/classe/${encodeURIComponent(activeClass?.id || '3eme')}" class="btn btn-outline btn-sm">Tout voir</a>
            </div>
            <div class="cluster" style="margin-top:0.55rem;">
              ${activeSubjects
                .map(
                  (subj) => `
                <a href="#/classe/${encodeURIComponent(activeClass.id)}/${encodeURIComponent(subj.id)}" class="btn btn-soft btn-sm">
                  ${escapeHtml(subj.name)}
                </a>
              `
                )
                .join('')}
            </div>
          </div>
          ${
            countdown
              ? `<div class="exam-countdown-card" id="exam-countdown-card">
                  <span class="badge badge-coral">Compte à rebours ${countdown.examName}</span>
                  <strong style="font-size:1.35rem;color:var(--indigo-900);">${countdown.daysLeft} jours restants</strong>
                  <span class="muted" style="font-size:0.78rem;">Session ${countdown.targetYear} (date indicative)</span>
                  <a href="#/annales" class="btn btn-primary btn-sm" style="margin-top:0.2rem;">S’entraîner sur les annales</a>
                </div>`
              : ''
          }
        </div>
      </div>
    </section>

    <div class="home-ticker" role="region" aria-label="Parcours et fonctionnalités Daraji">
      <div class="ticker-viewport" tabindex="0">
        <div class="ticker-track">
          <ul class="ticker-group">
            <li class="ticker-item">Choisis ta classe</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Retrouve tes matières</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Avance leçon par leçon</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Entraîne-toi avec des exercices corrigés</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Vérifie avec les quiz</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
            <li class="ticker-item">Révise même hors connexion</li>
            <li class="ticker-sep" aria-hidden="true">·</li>
          </ul>
          <ul class="ticker-group" aria-hidden="true">
            <li class="ticker-item">Choisis ta classe</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Retrouve tes matières</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Avance leçon par leçon</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Entraîne-toi avec des exercices corrigés</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Vérifie avec les quiz</li>
            <li class="ticker-sep">·</li>
            <li class="ticker-item">Révise même hors connexion</li>
            <li class="ticker-sep">·</li>
          </ul>
        </div>
      </div>
    </div>

    <section class="section" id="bloc-parcours" tabindex="-1" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>Ton parcours en 3 étapes</h2>
            <p class="muted">Une méthode simple pour réviser sans te perdre. Les contenus sont ajoutés et vérifiés progressivement.</p>
          </div>
          <a href="#/suivi" class="btn btn-soft btn-sm">Voir l’avancement des cours</a>
        </div>

        <div class="grid grid-3 journey-grid">
          <article class="card journey-step">
            <span class="journey-step-num" aria-hidden="true">1</span>
            <h3>Choisir sa classe et sa matière</h3>
            <p class="muted">Sélectionne ton niveau (de la 6ème à la Terminale) puis la matière que tu veux réviser.</p>
          </article>

          <article class="card journey-step">
            <span class="journey-step-num" aria-hidden="true">2</span>
            <h3>Comprendre la leçon</h3>
            <p class="muted">Lis l’essentiel du cours, les formules clés et les méthodes expliquées étape par étape.</p>
          </article>

          <article class="card journey-step">
            <span class="journey-step-num" aria-hidden="true">3</span>
            <h3>S’entraîner</h3>
            <p class="muted">Vérifie ta compréhension avec le quiz rapide et les exercices corrigés détaillés.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="choisis-ta-classe" tabindex="-1">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>Choisis ta classe</h2>
            <p class="muted">Accède aux matières et aux ressources disponibles pour ton niveau.</p>
          </div>
          <a href="#/classe/3eme" class="btn btn-soft btn-sm">Ouvrir la classe de 3ème</a>
        </div>

        <div class="grid grid-4">
          ${classes
            .map((cls) => {
              const stats = store.getProgressStats(cls.id);
              return `
                <article class="card card-interactive class-card">
                  <div class="stack-sm">
                    <div class="class-badge-row">
                      <span class="class-level-pill">${escapeHtml(cls.name)}</span>
                      <span class="badge ${cls.cycle === 'Collège' ? 'badge-violet' : 'badge-coral'}">${escapeHtml(cls.cycle)}</span>
                    </div>
                    <span class="muted" style="font-size:0.8rem;font-weight:700;">${escapeHtml(cls.badge)}</span>
                    <p style="font-size:0.92rem;color:var(--indigo-700);">${escapeHtml(cls.description)}</p>
                  </div>
                  <div class="stack-sm" style="margin-top:0.4rem;">
                    <div class="class-meta-row">
                      <span class="muted">${cls.subjects.length} matières</span>
                      <span class="muted">${stats.total} ressource${stats.total > 1 ? 's' : ''}</span>
                    </div>
                    <a href="#/classe/${encodeURIComponent(cls.id)}" class="btn btn-primary" aria-label="Voir les matières de ${escapeHtml(cls.name)}">
                      Voir les matières
                    </a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>

    <section class="section" id="bloc-ressources" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header">
          <h2>Ressources pour réviser efficacement</h2>
          <p class="muted">Accède directement aux cours, exercices corrigés, quiz et fiches pratiques.</p>
        </div>

        <div class="grid grid-3">
          ${HOME_RESOURCE_HUBS.map((hub) => {
            const [kind, val] = hub.filterType.split(':');
            const href =
              kind === 'route'
                ? `#/${encodeURIComponent(val)}`
                : kind === 'category'
                ? `#/recherche?cat=${encodeURIComponent(val)}`
                : `#/recherche?tag=${encodeURIComponent(val)}`;
            return `
              <a href="${href}" class="card card-interactive resource-tile" style="text-decoration:none;">
                <div class="resource-icon-box" aria-hidden="true">${renderIcon(hub.iconKey, { size: 22 })}</div>
                <div class="stack-sm">
                  <h3 style="font-size:1.05rem;">${escapeHtml(hub.title)}</h3>
                  <p style="font-size:0.9rem;color:var(--indigo-700);">${escapeHtml(hub.description)}</p>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="bloc-tarifs" tabindex="-1">
      <div class="container">
        <div class="section-header">
          <div class="cluster">
            <span class="badge badge-violet">Offres adaptées au Sénégal</span>
            <span class="badge badge-coral">Sans renouvellement automatique</span>
          </div>
          <h2>Tarifs simples en FCFA</h2>
          <p class="muted">Commence gratuitement, ou active le Pass Daraji par Wave ou Orange Money uniquement quand tu en as besoin.</p>
        </div>

        <div class="grid grid-2 pricing-grid">
          <article class="card pricing-card">
            <div class="pricing-card-header">
              <div class="stack-sm">
                <span class="badge badge-indigo" style="align-self:flex-start;">Découverte</span>
                <h3>Gratuit</h3>
                <p class="muted">Pour découvrir Daraji et réviser l’essentiel.</p>
              </div>
              <div class="pricing-price-box">
                <span class="pricing-amount">0 FCFA</span>
                <span class="muted" style="font-size:0.82rem;">Accès libre</span>
              </div>
            </div>

            <ul class="pricing-features">
              <li>Accès aux cours essentiels (6ème à Terminale)</li>
              <li>Fiches mémo et lexique de chapitre</li>
              <li>1 quiz rapide (5 questions) par chapitre</li>
              <li>Mode hors-ligne limité (fiches sélectionnées)</li>
            </ul>

            <a href="#choisis-ta-classe" class="btn btn-outline" data-scroll-target="choisis-ta-classe">Commencer gratuitement</a>
          </article>

          <article class="card pricing-card pricing-card-featured">
            <div class="pricing-card-header">
              <div class="stack-sm">
                <div class="cluster">
                  <span class="badge badge-coral" style="align-self:flex-start;">Recommandé · BFEM &amp; Bac</span>
                  ${
                    isAdminBypassActive()
                      ? '<span class="badge badge-success">Actif (Mode Admin)</span>'
                      : isCloudPassActive()
                        ? '<span class="badge badge-success">Pass Daraji actif</span>'
                        : ''
                  }
                </div>
                <h3>Pass Daraji</h3>
                <p class="muted">Tout débloquer sans engagement ni renouvellement automatique.</p>
              </div>
              <div class="pricing-price-box">
                <span class="pricing-amount" id="pass-price-display">2 000 FCFA</span>
                <span class="muted" style="font-size:0.82rem;" id="pass-period-display">par mois · sans renouvellement auto</span>
              </div>
            </div>

            <div class="cluster" role="group" aria-label="Choisir la durée du Pass Daraji">
              <button type="button" class="tab-btn is-active pass-duration-btn" data-price="2 000 FCFA" data-period="par mois · sans renouvellement auto" aria-pressed="true">2 000 F / mois</button>
              <button type="button" class="tab-btn pass-duration-btn" data-price="5 000 FCFA" data-period="par trimestre · sans renouvellement auto" aria-pressed="false">5 000 F / trimestre</button>
              <button type="button" class="tab-btn pass-duration-btn" data-price="15 000 FCFA" data-period="par an · sans renouvellement auto" aria-pressed="false">15 000 F / an</button>
            </div>

            <ul class="pricing-features">
              <li><strong>Navigation 100 % sans publicité (Zéro pub)</strong></li>
              <li>Tous les exercices et TD corrigés pas à pas</li>
              <li>Quiz complets illimités (15 questions + suivi)</li>
              <li>Toutes les annales BFEM &amp; Bac (2020–2025)</li>
              <li>Assistant d’étude Daradji illimité</li>
              <li>Téléchargement hors-ligne illimité</li>
            </ul>

            <div class="stack-sm">
              <div class="payment-badges">
                ${renderWaveBadgeSvg()}
                ${renderOrangeMoneyBadgeSvg()}
                <span class="muted" style="font-size:0.8rem;">Paiement mobile sécurisé</span>
              </div>
              <div class="cluster">
                <button type="button" class="btn btn-primary btn-sm pass-pay-btn" data-provider="Wave">Activer via Wave</button>
                <button type="button" class="btn btn-coral btn-sm pass-pay-btn" data-provider="Orange Money">Activer via Orange Money</button>
              </div>
              <div id="pass-payment-feedback" class="callout callout-astuce" hidden style="margin-block:0.25rem 0;"></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="bloc-faq" tabindex="-1" style="background:var(--bg-lavender-soft);border-block:1px solid var(--indigo-100);">
      <div class="container">
        <div class="section-header">
          <h2>Questions fréquentes (FAQ)</h2>
          <p class="muted">Les réponses essentielles sur les classes couvertes, la disponibilité des cours, la navigation et les tarifs.</p>
        </div>

        <div class="faq-list">
          <details class="card faq-item" open>
            <summary>Quelles classes sont couvertes sur Daraji ?</summary>
            <p class="muted">Daraji couvre le collège et le lycée au Sénégal, de la 6ème à la Terminale (6ème, 5ème, 4ème, 3ème, Seconde, Première et Terminale).</p>
          </details>

          <details class="card faq-item">
            <summary>Tous les cours et exercices sont-ils déjà disponibles ?</summary>
            <p class="muted">Non : les leçons, exercices corrigés et quiz sont intégrés et vérifiés progressivement. Tu peux consulter l’état d’avancement réel par classe et par matière dans la rubrique « Suivi &amp; Sources ».</p>
          </details>

          <details class="card faq-item">
            <summary>Comment naviguer facilement sur ordinateur et sur téléphone ?</summary>
            <p class="muted">Depuis l’accueil, clique sur « Choisir une classe », utilise la barre de recherche en haut de l’écran ou sers-toi de la barre de navigation rapide en bas sur téléphone (Ma classe, Ressources, Tarifs, Compte).</p>
          </details>

          <details class="card faq-item">
            <summary>Comment fonctionnent les tarifs de Daraji ?</summary>
            <p class="muted">Daraji est un service payant. Les montants, durées et formules d’abonnement n’ont pas encore été arrêtés : ils sont affichés comme « Tarif à définir » en attendant leur confirmation officielle.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header section-header-row">
          <div>
            <h2>À la une</h2>
            <p class="muted">Les incontournables pour progresser cette semaine — sélection pour ta classe de ${escapeHtml(activeClass?.name || '3ème')}.</p>
          </div>
          ${
            isAdminMode()
              ? `<a href="#/admin" id="home-manage-featured-btn" class="btn btn-outline btn-sm">Gérer « À la une »</a>`
              : ''
          }
        </div>

        <div class="grid grid-3">
          ${buildFeaturedCardsForClass(store, activeClass?.id || '3eme', featured)
            .map(
              (item) => `
              <article class="card card-interactive">
                <div class="featured-media">
                  <img src="${escapeHtml(item.image || './assets/images/exam-prep.jpg')}" alt="${escapeHtml(item.imageAlt || item.title)}" loading="lazy" />
                </div>
                <div class="cluster">
                  <span class="badge badge-violet">${escapeHtml(item.tag)}</span>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p style="font-size:0.92rem;color:var(--indigo-700);flex:1;">${escapeHtml(item.description)}</p>
                <a href="${escapeHtml(item.href)}" class="btn btn-indigo featured-open-btn">Ouvrir la ressource</a>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function bindHomeEvents(container) {
  bindAnimatedHeadline(container, { startDelayMs: 250 });
  bindPwaInstallCard(container);

  const scrollButtons = [
    { trigger: '#cta-choose-class', target: '#choisis-ta-classe' },
    { trigger: '#cta-discover-journey', target: '#bloc-parcours' }
  ];

  scrollButtons.forEach(({ trigger, target }) => {
    const btn = container.querySelector(trigger);
    const el = container.querySelector(target);
    if (btn && el) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.focus({ preventScroll: true });
      });
    }
  });

  container.querySelectorAll('[data-scroll-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = container.querySelector(`#${link.dataset.scrollTarget}`);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    });
  });

  // Sélecteur de durée Pass Daraji + demande de paiement Wave / Orange Money (mode aperçu)
  const priceEl = container.querySelector('#pass-price-display');
  const periodEl = container.querySelector('#pass-period-display');
  const payFeedback = container.querySelector('#pass-payment-feedback');
  let selectedPrice = '2 000 FCFA';
  let selectedPeriod = 'par mois · sans renouvellement auto';

  container.querySelectorAll('.pass-duration-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPrice = btn.dataset.price || '2 000 FCFA';
      selectedPeriod = btn.dataset.period || '';
      if (priceEl) priceEl.textContent = selectedPrice;
      if (periodEl) periodEl.textContent = selectedPeriod;
      container.querySelectorAll('.pass-duration-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });

  container.querySelectorAll('.pass-pay-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const providerLabel = btn.dataset.provider || 'Wave';
      if (!getCurrentUser()) {
        openAuthModal({
          requiredForPass: true,
          title: `Connecte-toi pour activer le Pass Daraji (${providerLabel})`,
          subtitle: 'La connexion est nécessaire pour lier ton paiement Wave / Orange Money à ton compte et retrouver ton Pass sur tous tes appareils.',
          onSuccess: () => btn.click()
        });
        return;
      }
      const providerKey = providerLabel.toLowerCase().includes('orange') ? 'orange_money' : 'wave';
      const planKey = selectedPrice.includes('15')
        ? 'annual'
        : selectedPrice.includes('5')
        ? 'quarterly'
        : 'monthly';

      if (payFeedback) {
        payFeedback.hidden = false;
        payFeedback.textContent = `Préparation de la demande ${providerLabel} (${selectedPrice})...`;
      }

      if (typeof fetch === 'function' && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        try {
          const token = await getAccessToken();
          const headers = { 'Content-Type': 'application/json' };
          if (token) headers.Authorization = `Bearer ${token}`;
          const res = await fetch('/api/payment-checkout', {
            method: 'POST',
            headers,
            body: JSON.stringify({ provider: providerKey, plan: planKey })
          });
          if (res.ok) {
            const data = await res.json();
            if (data.mode === 'live' && data.checkoutUrl) {
              window.location.href = data.checkoutUrl;
              return;
            }
            if (payFeedback && data.message) {
              payFeedback.textContent = data.message;
              return;
            }
          }
        } catch {
          // Repli propre en mode statique local / hors ligne
        }
      }

      if (payFeedback) {
        payFeedback.innerHTML = `<strong>Demande ${escapeHtml(providerLabel)} (${escapeHtml(selectedPrice)})</strong> : En mode aperçu, aucune transaction réelle n’est débitée. Lors de l’activation marchande, tu recevras un lien de paiement ${escapeHtml(providerLabel)} unique (sans renouvellement automatique).`;
      }
    });
  });

  // Fin bindHomeEvents
}
