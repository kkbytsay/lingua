import { prisma } from "@/src/lib/prisma";

export const getExercisesCount = async () => {
  const [total, drafts] = await Promise.all([
    prisma.exercise.count(),
    prisma.exercise.count({
      where: {
        status: "PLANNED",
      },
    }),
  ]);

  return { total, drafts };
};
