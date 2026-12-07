-- CreateEnum
CREATE TYPE "ExerciseType" AS ENUM ('FLASHCARD', 'MULTIPLE_CHOICE', 'FILL_IN_THE_BLANK', 'MATCHING', 'SENTENCE_BUILDER', 'TRANSLATION', 'DICTATION', 'SPEAKING', 'OPEN_WRITING');

-- CreateTable
CREATE TABLE "Exsercise" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" "ExerciseType" NOT NULL,
    "isDone" BOOLEAN NOT NULL DEFAULT false,
    "status" "LessonStatus" NOT NULL DEFAULT 'PLANNED',
    "lessonId" TEXT NOT NULL,

    CONSTRAINT "Exsercise_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Exsercise_lessonId_idx" ON "Exsercise"("lessonId");

-- AddForeignKey
ALTER TABLE "Exsercise" ADD CONSTRAINT "Exsercise_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
