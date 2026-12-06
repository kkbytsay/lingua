import { prisma } from "@/src/lib/prisma";

export async function getUpcomingLessons(limit = 3) {
  return prisma.lesson.findMany({
    where: {
      startsAt: { gte: new Date() },
    },
    orderBy: { startsAt: "asc" },
    take: limit,
    select: {
      id: true,
      title: true,
      startsAt: true,
      duration: true,
      status: true,
      student: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
}

export async function getWeeklyLessonsStat() {
  const now = new Date();

  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 7);

  const fourteenDaysAgo = new Date(now);
  fourteenDaysAgo.setDate(now.getDate() - 14);

  const [thisWeek, lastWeek] = await Promise.all([
    prisma.lesson.count({
      where: {
        status: "DONE",
        startsAt: {
          gte: sevenDaysAgo,
        },
      },
    }),

    prisma.lesson.count({
      where: {
        status: "DONE",
        startsAt: {
          gte: fourteenDaysAgo,
          lt: sevenDaysAgo,
        },
      },
    }),
  ]);

  const diff = lastWeek - thisWeek;

  return { thisWeek, diff };
}
export type UpcomingLesson = Awaited<
  ReturnType<typeof getUpcomingLessons>
>[number];
