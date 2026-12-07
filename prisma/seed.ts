import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";
import {
  ExerciseType,
  LessonStatus,
} from "../src/generated/prisma/enums";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

const students = [
  { name: "Анна Смирнова", email: "anna.smirnova@example.com" },
  { name: "Иван Петров", email: "ivan.petrov@example.com" },
  { name: "Мария Кузнецова", email: "maria.kuznetsova@example.com" },
  { name: "Дмитрий Соколов", email: "dmitry.sokolov@example.com" },
  { name: "Елена Попова", email: "elena.popova@example.com" },
  { name: "Алексей Лебедев", email: "alexey.lebedev@example.com" },
  { name: "Ольга Новикова", email: "olga.novikova@example.com" },
  { name: "Сергей Морозов", email: "sergey.morozov@example.com" },
  { name: "Татьяна Волкова", email: "tatiana.volkova@example.com" },
  { name: "Павел Егоров", email: "pavel.egorov@example.com" },
];

const lessonTitles = [
  "Английский: Present Simple",
  "Английский: Past Continuous",
  "Английский: разговорная практика",
  "Английский: подготовка к экзамену",
  "Английский: бизнес-лексика",
  "Английский: аудирование",
  "Английский: чтение и перевод",
  "Английский: письменная речь",
  "Английский: грамматика",
  "Английский: произношение",
];

const durations = [45, 60, 60, 90];

const exerciseTemplates: { title: string; type: ExerciseType }[] = [
  { title: "Карточки: неправильные глаголы", type: ExerciseType.FLASHCARD },
  { title: "Карточки: лексика «Путешествия»", type: ExerciseType.FLASHCARD },
  { title: "Выбор правильного времени", type: ExerciseType.MULTIPLE_CHOICE },
  { title: "Выбор подходящего предлога", type: ExerciseType.MULTIPLE_CHOICE },
  { title: "Вставьте пропущенное слово", type: ExerciseType.FILL_IN_THE_BLANK },
  { title: "Вставьте нужный артикль", type: ExerciseType.FILL_IN_THE_BLANK },
  { title: "Соедините слово и перевод", type: ExerciseType.MATCHING },
  { title: "Соберите предложение", type: ExerciseType.SENTENCE_BUILDER },
  { title: "Перевод с русского на английский", type: ExerciseType.TRANSLATION },
  { title: "Диктант: повседневные фразы", type: ExerciseType.DICTATION },
  { title: "Монолог на заданную тему", type: ExerciseType.SPEAKING },
  { title: "Эссе: моё хобби", type: ExerciseType.OPEN_WRITING },
];

const exercisesCount = 20;

function randomInt(max: number) {
  return Math.floor(Math.random() * max);
}

function randomItem<T>(items: readonly T[]): T {
  return items[randomInt(items.length)];
}

async function main() {
  const now = new Date();
  const lessonsPerStudent = 10;

  const emails = students.map((student) => student.email);
  await prisma.lesson.deleteMany({
    where: { student: { email: { in: emails } } },
  });
  await prisma.student.deleteMany({
    where: { email: { in: emails } },
  });

  for (const [studentIndex, studentData] of students.entries()) {
    const student = await prisma.student.create({ data: studentData });

    const lessons = Array.from({ length: lessonsPerStudent }, (_, i) => {
      const offsetDays = (studentIndex * lessonsPerStudent + i) % 60;
      const startsAt = new Date(now);
      startsAt.setDate(now.getDate() + offsetDays - 30);
      startsAt.setHours(9 + (i % 8), i % 2 === 0 ? 0 : 30, 0, 0);

      const isDone = startsAt < now;

      return {
        title: lessonTitles[i % lessonTitles.length],
        startsAt,
        duration: durations[i % durations.length],
        isDone,
        status: isDone ? LessonStatus.DONE : LessonStatus.PLANNED,
        studentId: student.id,
      };
    });

    await prisma.lesson.createMany({ data: lessons });
  }

  const allLessons = await prisma.lesson.findMany({
    where: { student: { email: { in: emails } } },
    select: { id: true, isDone: true },
  });

  const exercises = Array.from({ length: exercisesCount }, () => {
    const template = randomItem(exerciseTemplates);
    const lesson = randomItem(allLessons);

    return {
      title: template.title,
      type: template.type,
      isDone: lesson.isDone,
      status: lesson.isDone ? LessonStatus.DONE : LessonStatus.PLANNED,
      lessonId: lesson.id,
    };
  });

  await prisma.exsercise.createMany({ data: exercises });

  const [studentCount, lessonCount, exerciseCount] = await Promise.all([
    prisma.student.count(),
    prisma.lesson.count(),
    prisma.exsercise.count(),
  ]);
  console.log(
    `Готово: ${studentCount} учеников, ${lessonCount} уроков, ${exerciseCount} упражнений.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
