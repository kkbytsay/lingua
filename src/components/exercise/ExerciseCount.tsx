import { connection } from "next/server";
import { DashboardCard } from "../ui/DashboardCard";

import { EIconNames } from "@/src/lib/icons";

import { Typography } from "@mui/material";
import { getExercisesCount } from "@/src/lib/queries/exsercises";

export async function ExerciseCount() {
  await connection();

  const { total, drafts } = await getExercisesCount();
  const subcount = (
    <Typography variant="body2" sx={{ marginTop: "10px" }}>
      {drafts} в статусе черновик
    </Typography>
  );
  return (
    <DashboardCard
      title="СОЗДАНО УРОКОВ"
      count={total}
      subcount={subcount}
      icon={EIconNames.exerciseCardIcon}
    />
  );
}
