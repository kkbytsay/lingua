import { getStudentsCount } from "@/src/lib/queries/students";
import { connection } from "next/server";
import { DashboardCard } from "../ui/DashboardCard";

import { EIconNames } from "@/src/lib/icons";
import Typography from "@mui/material/Typography";

export async function StudentsCount() {
  await connection();

  const { students, inThisMonth } = await getStudentsCount();
  const subcount = (
    <Typography variant="body2" sx={{ marginTop: "10px" }}>
      {inThisMonth} за месяц
    </Typography>
  );
  return (
    <DashboardCard
      title="АКТИВНЫЕ УЧЕНИКИ"
      count={students}
      subcount={subcount}
      icon={EIconNames.studentsCardIcon}
    />
  );
}
