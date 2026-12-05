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

export type UpcomingLesson = Awaited<
  ReturnType<typeof getUpcomingLessons>
>[number];
