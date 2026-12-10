const CACHE_NAME = 'daraji-cache-v76';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/logo-daraji.svg',
  './assets/images/hero-students.jpg',
  './assets/images/exam-prep.jpg',
  './assets/images/offline-study.jpg',
  './styles/tokens.css',
  './styles/base.css',
  './styles/layout.css',
  './styles/components.css',
  './styles/landing.css',
  './src/app.js',
  './src/utils/dom.js',
  './src/utils/mathFormat.js',
  './src/components/backToTop.js',
  './src/components/animatedHeadline.js',
  './src/components/onboardingModal.js',
  './src/components/authModal.js',
  './src/components/landing/LandingButton.js',
  './src/components/landing/LandingCard.js',
  './src/components/landing/HeroMockupCard.js',
  './src/components/landing/PreviewQuizModal.js',
  './src/views/landingView.js',
  './src/components/pwaInstall.js',
  './src/state/store.js',
  './src/data/curriculum.js',
  './src/data/curriculumTracker.js',
  './src/data/annales.js',
  './src/data/methodoData.js',
  './src/data/annalesDissertations.js',
  './src/data/annalesDissBfem.js',
  './src/data/annalesDissBac.js',
  './src/data/tdData.js',
  './src/data/td/index.js',
  './src/data/td/td-6eme-maths-01-nombres-decimaux.js',
  './src/data/td/td-6eme-maths-02-addition-decimaux.js',
  './src/data/td/td-6eme-maths-03-soustraction-decimaux.js',
  './src/data/annales-bfem.js',
  './src/data/annales-bfem-pc.js',
  './src/data/annales-bfem-fr.js',
  './src/data/annales-bac.js',
  './src/data/annales-bac-pc.js',
  './src/data/lessons.js',
  './src/data/lessons-6eme-maths-part2.js',
  './src/data/lessons-6eme-maths-part3.js',
  './src/data/lessons-6eme-francais-part1.js',
  './src/data/lessons-6eme-francais-part2.js',
  './src/data/lessons-6eme-svt.js',
  './src/data/lessons-6eme-anglais-part1.js',
  './src/data/lessons-6eme-anglais-part2.js',
  './src/data/lessons-6eme-anglais-part3.js',
  './src/data/lessons-6eme-histoire-part1.js',
  './src/data/lessons-6eme-histoire-part2.js',
  './src/data/lessons-6eme-geo-part1.js',
  './src/data/lessons-6eme-geo-part2.js',
  './src/data/lessons-5eme-maths-part1.js',
  './src/data/lessons-5eme-maths-part2.js',
  './src/data/lessons-5eme-francais-part1.js',
  './src/data/lessons-5eme-francais-part2.js',
  './src/data/lessons-5eme-anglais-part1.js',
  './src/data/lessons-5eme-anglais-part2.js',
  './src/data/lessons-5eme-anglais-part3.js',
  './src/data/lessons-5eme-svt-part1.js',
  './src/data/lessons-5eme-svt-part2.js',
  './src/data/lessons-5eme-histoire-part1.js',
  './src/data/lessons-5eme-histoire-part2.js',
  './src/data/lessons-5eme-geo-part1.js',
  './src/data/lessons-5eme-geo-part2.js',
  './src/data/lessons-4eme-maths-part1.js',
  './src/data/lessons-4eme-maths-part2.js',
  './src/data/lessons-4eme-francais-part1.js',
  './src/data/lessons-4eme-francais-part2.js',
  './src/data/lessons-4eme-pc-part1.js',
  './src/data/lessons-4eme-pc-part2.js',
  './src/data/lessons-4eme-anglais-part1.js',
  './src/data/lessons-4eme-anglais-part2.js',
  './src/data/lessons-4eme-svt-part1.js',
  './src/data/lessons-4eme-svt-part2.js',
  './src/data/lessons-4eme-histoire-part1.js',
  './src/data/lessons-4eme-histoire-part2.js',
  './src/data/lessons-4eme-geo-part1.js',
  './src/data/lessons-4eme-geo-part2.js',
  './src/data/lessons-3eme-maths-part1.js',
  './src/data/lessons-3eme-maths-part2.js',
  './src/data/lessons-3eme-francais.js',
  './src/data/lessons-3eme-pc-part1.js',
  './src/data/lessons-3eme-pc-part2.js',
  './src/data/lessons-3eme-svt-part1.js',
  './src/data/lessons-3eme-svt-part2.js',
  './src/data/lessons-3eme-anglais-part1.js',
  './src/data/lessons-3eme-anglais-part2.js',
  './src/data/lessons-3eme-histoire-part1.js',
  './src/data/lessons-3eme-histoire-part2.js',
  './src/data/lessons-3eme-geo.js',
  './src/data/lessons-2nde-maths-part1.js',
  './src/data/lessons-2nde-maths-part2.js',
  './src/data/lessons-2nde-francais-part1.js',
  './src/data/lessons-2nde-francais-part2.js',
  './src/data/lessons-2nde-anglais-part1.js',
  './src/data/lessons-2nde-anglais-part2.js',
  './src/data/lessons-2nde-histoire-part1.js',
  './src/data/lessons-2nde-histoire-part2.js',
  './src/data/lessons-2nde-geo-part1.js',
  './src/data/lessons-2nde-geo-part2.js',
  './src/data/lessons-2nde-pc-part1.js',
  './src/data/lessons-2nde-pc-part2.js',
  './src/data/lessons-2nde-svt.js',
  './src/data/lessons-2nde-economie-part1.js',
  './src/data/lessons-2nde-economie-part2.js',
  './src/data/lessons-1ere-philo.js',
  './src/data/lessons-1ere-francais-part1.js',
  './src/data/lessons-1ere-francais-part2.js',
  './src/data/lessons-1ere-anglais-part1.js',
  './src/data/lessons-1ere-anglais-part2.js',
  './src/data/lessons-1ere-economie-part1.js',
  './src/data/lessons-1ere-economie-part2.js',
  './src/data/lessons-1ere-histoire-part1.js',
  './src/data/lessons-1ere-histoire-part2.js',
  './src/data/lessons-1ere-geo-part1.js',
  './src/data/lessons-1ere-geo-part2.js',
  './src/data/lessons-1ere-maths-part1.js',
  './src/data/lessons-1ere-maths-part2.js',
  './src/data/lessons-1ere-svt-part1.js',
  './src/data/lessons-1ere-svt-part2.js',
  './src/data/lessons-1ere-pc-part1.js',
  './src/data/lessons-1ere-pc-part2.js',
  './src/data/lessons-tle-philo-part1.js',
  './src/data/lessons-tle-philo-part2.js',
  './src/data/lessons-tle-francais-part1.js',
  './src/data/lessons-tle-francais-part2.js',
  './src/data/lessons-tle-anglais-part1.js',
  './src/data/lessons-tle-anglais-part2.js',
  './src/data/lessons-tle-histoire-part1.js',
  './src/data/lessons-tle-histoire-part2.js',
  './src/data/lessons-tle-geo-part1.js',
  './src/data/lessons-tle-geo-part2.js',
  './src/data/lessons-tle-maths-part1.js',
  './src/data/lessons-tle-maths-part2.js',
  './src/data/lessons-tle-svt-part1.js',
  './src/data/lessons-tle-svt-part2.js',
  './src/data/lessons-tle-pc-part1.js',
  './src/data/lessons-tle-pc-part2.js',
  './src/utils/dom.js',
  './src/utils/offline.js',
  './src/lib/supabase.js',
  './src/components/header.js',
  './src/components/bottomNav.js',
  './src/components/breadcrumb.js',
  './src/components/calloutBox.js',
  './src/components/diagrams.js',
  './src/components/icons.js',
  './src/components/quizWidget.js',
  './src/components/flashcardsWidget.js',
  './src/components/lessonAudioPlayer.js',
  './src/components/assistantDrawer.js',
  './src/components/toast.js',
  './src/views/homeView.js',
  './src/views/classView.js',
  './src/views/subjectView.js',
  './src/views/categoryView.js',
  './src/views/lessonView.js',
  './src/views/searchView.js',
  './src/views/accountView.js',
  './src/views/adminView.js',
  './src/views/trackerView.js',
  './src/views/annalesView.js',
  './src/views/mockExamView.js',
  './src/views/challengeView.js',
  './src/views/teacherView.js',
  './src/views/tdView.js',
  './src/views/assistantView.js',
  './src/views/methodoView.js'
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
