-- Rename table (typo fix: Exsercise -> Exercise)
ALTER TABLE "Exsercise" RENAME TO "Exercise";

-- Rename constraints and indexes to match the new table name
ALTER TABLE "Exercise" RENAME CONSTRAINT "Exsercise_pkey" TO "Exercise_pkey";
ALTER TABLE "Exercise" RENAME CONSTRAINT "Exsercise_lessonId_fkey" TO "Exercise_lessonId_fkey";
ALTER INDEX "Exsercise_lessonId_idx" RENAME TO "Exercise_lessonId_idx";
