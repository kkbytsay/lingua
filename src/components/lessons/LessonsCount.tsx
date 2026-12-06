import { connection } from "next/server";
import { DashboardCard } from "../ui/DashboardCard";

import { EIconNames } from "@/src/lib/icons";
import { getWeeklyLessonsStat } from "@/src/lib/queries/lessons";
import { Typography } from "@mui/material";

export async function LessonsCount() {
  await connection();

  const { thisWeek, diff } = await getWeeklyLessonsStat();
  const subcount = (
    <Typography variant="body2" sx={{ marginTop: "10px" }}>
      {diff} к прошлой неделе
    </Typography>
  );
  return (
    <DashboardCard
      title="УРОКОВ ЗА НЕДЕЛЮ"
      count={thisWeek}
      subcount={subcount}
      icon={EIconNames.lessonsCardIcon}
    />
  );
}
