const CACHE_NAME = 'daraji-cache-v393';
const IZIKIT_PAGES = new Set(['/login', '/signup', '/verify-email', '/forgot-password', '/reset-password']);
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/logo-daraji.svg',
  './assets/icone-32.png',
  './assets/icone-180.png',
  './assets/icone-512.png',
  './assets/images/hero-students.jpg',
  './assets/images/exam-prep.jpg',
  './assets/images/offline-study.jpg',
  './styles/tokens.css',
  './styles/base.css',
  './styles/layout.css',
  './styles/components.css',
  './src/styles/classPage.css',
  './styles/pass.css',
  './styles/dashboard.css',
  './styles/admin.css',
  './src/views/dashboardView.js',
  './styles/mobile.css',
  './src/styles/landing/tokens.css',
  './src/styles/landing/landing.css',
  './src/styles/landing/animations.css',
  './src/app.js',
  './src/lib/passAccess.js',
  './src/utils/dom.js',
  './src/utils/profileName.js',
  './src/utils/mathFormat.js',
  './src/components/brandLogo.js',
  './src/components/pedagogicalBox.js',
  './src/components/svtDiagram.js',
  './src/components/svtLessonTemplate.js',
  './src/components/classSidebar.js',
  './src/components/annalesReader.js',
  './src/components/backToTop.js',
  './src/lib/focusTrap.js',
  './src/components/animatedHeadline.js',
  './src/components/onboardingModal.js',
  './src/components/authModal.js',
  './src/components/passPaywallModal.js',
  './src/components/landing/ui.js',
  './src/components/landing/cards.js',
  './src/components/landing/LandingHeader.js',
  './src/components/landing/HeroSection.js',
  './src/components/landing/StatsPwaSection.js',
  './src/components/landing/ProblemSection.js',
  './src/components/landing/CurriculumShowcaseSection.js',
  './src/components/landing/FeaturesSection.js',
  './src/components/landing/HowItWorksSection.js',
  './src/components/landing/TestimonialsSection.js',
  './src/components/landing/PassBannerSection.js',
  './src/components/landing/PricingSection.js',
  './src/components/landing/FinalCtaSection.js',
  './src/components/landing/LandingFooter.js',
  './src/components/landing/CoursePreviewModal.js',
  './src/views/landingView.js',
  './src/views/passView.js',
  './src/views/paiementRetourView.js',
  './src/components/pwaInstall.js',
  './src/components/announcementBanner.js',
  './src/lib/siteSettings.js',
  './src/state/store.js',
  './src/data/curriculum.js',
  './src/data/curriculumTracker.js',
  './src/data/annales.js',
  './src/data/annales-publiques.generated.js',
  './src/data/annales/helpers.js',
  './src/lib/corriges.js',
  './src/data/methodoData.js',
  './src/data/annalesDissertations.js',
  './src/data/annalesDissBfem.js',
  './src/data/annalesDissBac.js',
  './src/data/tdData.js',
  './src/data/tdBuild.js',
  './src/data/td-publics.generated.js',
  './src/data/lessons.js',
  './src/data/publicLessons.generated.js',
  './src/data/quizBalance.js',
  './src/data/maths3emeSchemas.js',
  './src/utils/dom.js',
  './src/utils/offline.js',
  './src/lib/apiClient.js',
  './src/lib/cloud.js',
  './src/components/header.js',
  './src/components/bottomNav.js',
  './src/components/breadcrumb.js',
  './src/components/calloutBox.js',
  './src/components/diagrams.js',
  './src/components/icons.js',
  './src/components/dashIcons.js',
  './src/components/quizWidget.js',
  './src/components/flashcardsWidget.js',
  './src/components/lessonAudioPlayer.js',
  './src/components/assistantDrawer.js',
  './src/components/toast.js',
  './src/components/reportButton.js',
  './src/lib/catalogStats.js',
  './src/lib/adminSections.js',
  './src/views/homeView.js',
  './src/views/classView.js',
  './src/views/subjectView.js',
  './src/views/categoryView.js',
  './src/views/lessonView.js',
  './src/views/searchView.js',
  './src/views/accountView.js',
  './src/views/adminView.js',
  './src/views/adminOverview.js',
  './src/views/trackerView.js',
  './src/views/annalesView.js',
  './src/views/mockExamView.js',
  './src/views/challengeView.js',
  './src/views/teacherView.js',
  './src/views/tdView.js',
  './src/views/assistantView.js',
  './src/views/methodoView.js',
  './src/utils/seo.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => null)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  try {
    const reqUrl = new URL(event.request.url);
    if (reqUrl.pathname.startsWith('/api/')) return;
    // Pages et fichiers d'izikit servis sur le domaine de Daraji (réécritures
    // de vercel.json) : jamais en cache, leurs liens portent des jetons.
    if (reqUrl.pathname.startsWith('/_next/') || IZIKIT_PAGES.has(reqUrl.pathname)) return;
  } catch {
    // ignore URL parse error
  }
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match('./index.html'))
      )
  );
});
