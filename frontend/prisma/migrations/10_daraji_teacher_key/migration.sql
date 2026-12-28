-- Clé secrète du prof (empreinte SHA-256) : seul le prof qui a créé le devoir
-- lit les noms et les notes des copies ; le code seul ne suffit plus.
ALTER TABLE "TeacherAssignment" ADD COLUMN "teacherKeyHash" TEXT;
