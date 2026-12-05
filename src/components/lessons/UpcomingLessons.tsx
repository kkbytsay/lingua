import { connection } from "next/server";

import { getUpcomingLessons } from "@/src/lib/queries/lessons";
import { UpcomingLessonsList } from "./UpcomingLessonsList";

export async function UpcomingLessons() {
  await connection();

  const lessons = await getUpcomingLessons(3);

  return <UpcomingLessonsList lessons={lessons} />;
}
