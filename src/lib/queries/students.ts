import { prisma } from "@/src/lib/prisma";

export const getStudentsCount = async () => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [students, inThisMonth] = await Promise.all([
    prisma.student.count(),
    prisma.student.count({
      where: {
        lessons: {
          some: {
            status: "DONE",
            startsAt: {
              gte: thirtyDaysAgo,
            },
          },
        },
      },
    }),
  ]);
  return { students, inThisMonth };
};
