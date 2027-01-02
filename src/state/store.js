import {
  INITIAL_CLASSES,
  INITIAL_SUBJECTS,
  INITIAL_FEATURED,
  RESOURCE_CATEGORIES
} from '../data/curriculum.js';
import { INITIAL_LESSONS } from '../data/lessons.js';
import { canAccessLesson, filterClasses } from '../lib/classAccess.js';

const STORAGE_KEY = 'daraji_app_state_v1';

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function createDefaultState() {
  return {
    profile: {
      firstName: 'Awa',
      lastName: 'Ndiaye',
      school: 'Collège / Lycée (Sénégal)',
      classId: '3eme',
      seriesId: '',
      seriesLabel: '3ème',
      examGoal: 'BFEM — Mention Très Bien',
      onboardingDone: false
    },
    completedLessons: [],
    favorites: ['3eme-maths-07-thales'],
    offlineIds: ['3eme-maths-07-thales'],
    quizScores: {},
    mockExams: [],
    teacherAssignments: [],
    xp: 0,
    studyDays: [],
    activityLog: [],
    dataSaver: false,
    classes: cloneData(INITIAL_CLASSES),
    subjects: cloneData(INITIAL_SUBJECTS),
    lessons: cloneData(INITIAL_LESSONS),
    featured: cloneData(INITIAL_FEATURED),
    assistantHistory: [
      {
        role: 'bot',
        text: 'Bonjour ! Je suis l’Assistant Daradji. Pose-moi une question sur une leçon, un théorème, une méthode de dissertation ou un exercice de révision.'
      }
    ]
  };
}

class DarajiStore {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      const mergedSubjects = (parsed.subjects || base.subjects).map((subj) => {
        const baseMatch = base.subjects.find((b) => b.id === subj.id);
        return {
          ...subj,
          iconKey: subj.iconKey || baseMatch?.iconKey || 'book'
        };
      });
      const baseIds = new Set(base.lessons.map((b) => b.id));
      const customFromStorage = Array.isArray(parsed.customLessons)
        ? parsed.customLessons
        : (parsed.lessons || []).filter((l) => l && l.id && !baseIds.has(l.id));
      const mergedLessons = [...base.lessons, ...customFromStorage];
      return {
        ...base,
        ...parsed,
        classes: base.classes,
        subjects: mergedSubjects,
        lessons: mergedLessons,
        mockExams: Array.isArray(parsed.mockExams) ? parsed.mockExams : [],
        teacherAssignments: Array.isArray(parsed.teacherAssignments) ? parsed.teacherAssignments : [],
        profile: { ...base.profile, ...(parsed.profile || {}) }
      };
    } catch {
      return createDefaultState();
    }
  }

  save() {
    try {
      const baseIds = new Set(INITIAL_LESSONS.map((b) => b.id));
      const customLessons = (this.state.lessons || []).filter((l) => l && l.id && !baseIds.has(l.id));
      const toPersist = { ...this.state, customLessons };
      delete toPersist.lessons;
      delete toPersist.classes;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
    } catch {
      // Ignore quota errors in constrained environments
    }
    this.listeners.forEach((cb) => cb(this.state));
    if (typeof this.cloudSyncHandler === 'function') {
      this.cloudSyncHandler(this);
    }
  }

  setCloudSyncHandler(fn) {
    this.cloudSyncHandler = typeof fn === 'function' ? fn : null;
  }

  hydrateFromCloud({ profile, lessonRows = [] } = {}) {
    if (profile && typeof profile === 'object') {
      this.state.profile = {
        ...this.state.profile,
        firstName: profile.first_name || this.state.profile.firstName,
        lastName: profile.last_name || this.state.profile.lastName,
        school: profile.school || this.state.profile.school,
        classId: profile.class_id || this.state.profile.classId,
        seriesId: profile.series_id || this.state.profile.seriesId,
        seriesLabel: profile.series_label || this.state.profile.seriesLabel,
        examGoal: profile.exam_goal || this.state.profile.examGoal
      };
      if (typeof profile.xp === 'number') {
        this.state.xp = Math.max(Number(this.state.xp) || 0, profile.xp);
      }
      if (typeof profile.data_saver === 'boolean') {
        this.state.dataSaver = profile.data_saver;
      }
    }

    if (Array.isArray(lessonRows) && lessonRows.length > 0) {
      const completedSet = new Set(this.state.completedLessons || []);
      const favSet = new Set(this.state.favorites || []);
      const quizScores = { ...(this.state.quizScores || {}) };

      for (const row of lessonRows) {
        if (!row?.lesson_id) continue;
        if (row.completed) completedSet.add(row.lesson_id);
        if (row.is_favorite) favSet.add(row.lesson_id);
        if (typeof row.best_quiz_score === 'number' && typeof row.best_quiz_total === 'number' && row.best_quiz_total > 0) {
          const prev = quizScores[row.lesson_id];
          const prevBest = prev ? Number(prev.bestScore ?? prev.score ?? 0) : -1;
          if (row.best_quiz_score >= prevBest) {
            quizScores[row.lesson_id] = {
              score: row.best_quiz_score,
              total: row.best_quiz_total,
              bestScore: row.best_quiz_score,
              bestTotal: row.best_quiz_total
            };
          }
        }
      }

      this.state.completedLessons = [...completedSet];
      this.state.favorites = [...favSet];
      this.state.quizScores = quizScores;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore
    }
    this.listeners.forEach((cb) => cb(this.state));
  }

  subscribe(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  getState() {
    return this.state;
  }

  getCategories() {
    return RESOURCE_CATEGORIES;
  }

  getClassById(id) {
    return this.state.classes.find((c) => c.id === id);
  }

  getSubjectById(id) {
    return this.state.subjects.find((s) => s.id === id);
  }

  getCategoryById(id) {
    return RESOURCE_CATEGORIES.find((cat) => cat.id === id);
  }

  /** Leçon d'un identifiant, sans le cloisonnement par classe (gardes de route, SEO). */
  getLessonByIdRaw(id) {
    return this.state.lessons.find((l) => l.id === id);
  }

  /** Leçon d'un identifiant ; introuvable si elle sort de la classe de l'élève connecté. */
  getLessonById(id) {
    const lesson = this.getLessonByIdRaw(id);
    return lesson && canAccessLesson(lesson) ? lesson : undefined;
  }

  /** Classes visibles : toutes, ou la seule classe d'un élève connecté. */
  getVisibleClasses() {
    return filterClasses(this.state.classes);
  }

  lessonHasCategory(lesson, categoryId) {
    if (!categoryId) return true;
    const effectiveCat = lesson.categoryId || 'cours';
    if (effectiveCat === categoryId) return true;
    // Un cours complet rédigé alimente aussi les catégories Exercices, TD, Fiches et Quiz
    if (effectiveCat === 'cours') {
      if (categoryId === 'exercices') return Boolean(lesson.exercises?.length);
      if (categoryId === 'td') return Boolean(lesson.exercises?.length || lesson.sections?.length);
      if (categoryId === 'fiches') return Boolean(lesson.memo?.length || lesson.lexicon?.length);
      if (categoryId === 'quiz') return Boolean(lesson.quiz?.length);
    }
    return false;
  }

  getLessonsByFilter({ classId, subjectId, categoryId, query, tag } = {}) {
    const q = (query || '').trim().toLowerCase();
    return this.state.lessons.filter((lesson) => {
      if (!canAccessLesson(lesson)) return false;
      if (classId && lesson.classId !== classId) return false;
      if (subjectId && lesson.subjectId !== subjectId) return false;
      if (categoryId && !this.lessonHasCategory(lesson, categoryId)) return false;
      if (tag && !(lesson.tags || []).includes(tag)) return false;
      if (q) {
        const cls = this.getClassById(lesson.classId)?.name || '';
        const subj = this.getSubjectById(lesson.subjectId)?.name || '';
        const cat = this.getCategoryById(lesson.categoryId)?.name || '';
        const haystack = [
          lesson.title,
          lesson.description,
          lesson.chapter,
          lesson.part || '',
          cls,
          subj,
          cat,
          ...(lesson.tags || [])
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  /**
   * Compte les ressources disponibles pour une classe/matière/catégorie.
   */
  /** Un chapitre = une leçon de la catégorie « cours », hors démonstrations. Source unique des nombres de leçons affichés. */
  isChapter(lesson) {
    return (lesson.categoryId || 'cours') === 'cours' && !lesson.isDemo;
  }

  getChapters(classId, subjectId) {
    return this.state.lessons.filter(
      (l) =>
        canAccessLesson(l) &&
        this.isChapter(l) &&
        (!classId || l.classId === classId) &&
        (!subjectId || l.subjectId === subjectId)
    );
  }

  countChapters(classId, subjectId) {
    return this.getChapters(classId, subjectId).length;
  }

  countResources(classId, subjectId, categoryId) {
    return this.state.lessons.filter(
      (l) =>
        canAccessLesson(l) &&
        (!classId || l.classId === classId) &&
        (!subjectId || l.subjectId === subjectId) &&
        (!categoryId || this.lessonHasCategory(l, categoryId))
    ).length;
  }

  getProgressStats(classId = null) {
    const scope = this.getChapters(classId);
    const total = scope.length || 1;
    const completed = scope.filter((l) => this.state.completedLessons.includes(l.id)).length;
    return {
      completed,
      total: scope.length,
      percent: Math.round((completed / total) * 100)
    };
  }

  /** Note une activité d'étude (sans sauvegarder : l'appelant le fait) pour la série de jours et le fil d'activité. */
  logActivity(entry) {
    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    if (!Array.isArray(this.state.studyDays)) this.state.studyDays = [];
    if (!this.state.studyDays.includes(day)) this.state.studyDays.push(day);
    this.state.studyDays = this.state.studyDays.slice(-400);
    if (!Array.isArray(this.state.activityLog)) this.state.activityLog = [];
    this.state.activityLog.unshift({ ...entry, at: now.toISOString() });
    this.state.activityLog = this.state.activityLog.slice(0, 30);
  }

  /** Nombre de jours d'étude consécutifs jusqu'à aujourd'hui (hier compte encore : la série ne casse qu'après un jour sans étude). */
  getStreak() {
    const days = new Set(this.state.studyDays || []);
    const cursor = new Date();
    if (!days.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (days.has(cursor.toISOString().slice(0, 10))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  toggleCompleted(lessonId) {
    const idx = this.state.completedLessons.indexOf(lessonId);
    const added = idx === -1;
    if (added) {
      this.state.completedLessons.push(lessonId);
      this.logActivity({ type: 'lesson', lessonId });
    } else {
      this.state.completedLessons.splice(idx, 1);
    }
    this.save();
    return added;
  }

  toggleFavorite(lessonId) {
    const idx = this.state.favorites.indexOf(lessonId);
    const added = idx === -1;
    if (added) {
      this.state.favorites.push(lessonId);
    } else {
      this.state.favorites.splice(idx, 1);
    }
    this.save();
    return added;
  }

  toggleOffline(lessonId) {
    const idx = this.state.offlineIds.indexOf(lessonId);
    const added = idx === -1;
    if (added) {
      this.state.offlineIds.push(lessonId);
    } else {
      this.state.offlineIds.splice(idx, 1);
    }
    this.save();
    return added;
  }

  clearOffline() {
    this.state.offlineIds = [];
    this.save();
  }

  toggleDataSaver() {
    this.state.dataSaver = !this.state.dataSaver;
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.dataSaver = this.state.dataSaver ? '1' : '0';
    }
    this.save();
    return this.state.dataSaver;
  }

  estimateLessonKb(lesson) {
    if (!lesson) return 0;
    try {
      const bytes = JSON.stringify(lesson).length;
      return Math.max(4, Math.round(bytes / 1024));
    } catch {
      return 12;
    }
  }

  addXp(points) {
    const amount = Number(points) || 0;
    this.state.xp = (Number(this.state.xp) || 0) + amount;
    this.save();
    return this.state.xp;
  }

  saveQuizScore(lessonId, score, total) {
    const prev = this.state.quizScores[lessonId];
    const prevRatio = prev && prev.bestTotal ? (prev.bestScore ?? prev.score ?? 0) / prev.bestTotal : -1;
    const nextRatio = total > 0 ? score / total : 0;
    const keepPrev = prev && prevRatio > nextRatio;

    const entry = {
      score,
      total,
      bestScore: keepPrev ? prev.bestScore ?? prev.score : score,
      bestTotal: keepPrev ? prev.bestTotal ?? prev.total : total,
      updatedAt: new Date().toISOString()
    };
    this.state.quizScores[lessonId] = entry;
    this.logActivity({ type: 'quiz', lessonId, score, total });
    this.save();
    return entry;
  }

  saveMockExamResult(entry) {
    if (!Array.isArray(this.state.mockExams)) {
      this.state.mockExams = [];
    }
    const existingIdx = entry.id ? this.state.mockExams.findIndex((item) => item.id === entry.id) : -1;
    const record = {
      ...entry,
      id: entry.id || `exam-${Date.now()}`,
      updatedAt: new Date().toISOString(),
      createdAt: entry.createdAt || new Date().toISOString()
    };
    if (existingIdx >= 0) {
      this.state.mockExams[existingIdx] = record;
    } else {
      this.state.mockExams.unshift(record);
      this.logActivity({ type: 'exam', title: record.paperTitle || 'Examen blanc', subjectLabel: record.subjectLabel || '', score: record.scoreOutOf20 });
      if (this.state.mockExams.length > 50) {
        this.state.mockExams = this.state.mockExams.slice(0, 50);
      }
    }
    this.save();
    return record;
  }

  saveTeacherAssignment(assignment) {
    if (!Array.isArray(this.state.teacherAssignments)) {
      this.state.teacherAssignments = [];
    }
    const record = {
      ...assignment,
      id: assignment.id || `dev-${Date.now().toString(36)}`,
      submissions: Array.isArray(assignment.submissions) ? assignment.submissions : [],
      createdAt: assignment.createdAt || new Date().toISOString()
    };
    this.state.teacherAssignments.unshift(record);
    if (this.state.teacherAssignments.length > 50) {
      this.state.teacherAssignments = this.state.teacherAssignments.slice(0, 50);
    }
    this.save();
    return record;
  }

  /** Garde la clé secrète de prof d'un devoir (elle seule ouvre ses copies en ligne). */
  setTeacherAssignmentKey(assignmentId, teacherKey) {
    const target = (this.state.teacherAssignments || []).find((a) => a.id === assignmentId);
    if (!target || !teacherKey) return;
    target.teacherKey = teacherKey;
    this.save();
  }

  recordAssignmentSubmission(assignmentMeta, submission) {
    if (!Array.isArray(this.state.teacherAssignments)) {
      this.state.teacherAssignments = [];
    }
    let target = this.state.teacherAssignments.find((a) => a.id === assignmentMeta.id);
    if (!target) {
      target = {
        ...assignmentMeta,
        submissions: [],
        createdAt: new Date().toISOString()
      };
      this.state.teacherAssignments.unshift(target);
    }
    const already = target.submissions.some(
      (s) => s.studentName.trim().toLowerCase() === submission.studentName.trim().toLowerCase()
    );
    if (!already) {
      target.submissions.push({
        ...submission,
        submittedAt: new Date().toISOString()
      });
      this.save();
    }
    return target;
  }

  updateProfile(patch) {
    this.state.profile = { ...this.state.profile, ...patch };
    this.save();
  }

  addAssistantMessage(role, text) {
    this.state.assistantHistory.push({ role, text });
    if (this.state.assistantHistory.length > 30) {
      this.state.assistantHistory = this.state.assistantHistory.slice(-30);
    }
    this.save();
  }

  /* Opérations d'administration */
  upsertClass(cls) {
    const idx = this.state.classes.findIndex((c) => c.id === cls.id);
    if (idx >= 0) {
      this.state.classes[idx] = { ...this.state.classes[idx], ...cls };
    } else {
      this.state.classes.push(cls);
    }
    this.save();
  }

  upsertSubject(subject) {
    const idx = this.state.subjects.findIndex((s) => s.id === subject.id);
    if (idx >= 0) {
      this.state.subjects[idx] = { ...this.state.subjects[idx], ...subject };
    } else {
      this.state.subjects.push(subject);
    }
    this.save();
  }

  upsertLesson(lesson) {
    const idx = this.state.lessons.findIndex((l) => l.id === lesson.id);
    if (idx >= 0) {
      this.state.lessons[idx] = { ...this.state.lessons[idx], ...lesson };
    } else {
      this.state.lessons.unshift(lesson);
    }
    this.save();
  }

  deleteLesson(lessonId) {
    this.state.lessons = this.state.lessons.filter((l) => l.id !== lessonId);
    this.save();
  }

  upsertFeatured(item) {
    const idx = this.state.featured.findIndex((f) => f.id === item.id);
    if (idx >= 0) {
      this.state.featured[idx] = { ...this.state.featured[idx], ...item };
    } else {
      this.state.featured.unshift(item);
    }
    this.save();
  }

  deleteFeatured(id) {
    this.state.featured = this.state.featured.filter((f) => f.id !== id);
    this.save();
  }

  resetDemoData() {
    const fresh = createDefaultState();
    this.state = {
      ...fresh,
      profile: this.state.profile
    };
    this.save();
  }
}

export const store = new DarajiStore();
