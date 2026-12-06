import { getStudentsCount } from "@/src/lib/queries/students";
import { connection } from "next/server";
import { DashboardCard } from "../ui/DashboardCard";

import { EIconNames } from "@/src/lib/icons";

export async function StudentsCount() {
  await connection();

  const { students, inThisMonth } = await getStudentsCount();

  return (
    <DashboardCard
      title="АКТИВНЫЕ УЧЕНИКИ"
      count={students}
      subcount={inThisMonth}
      icon={EIconNames.usersIcon}
    />
  );
}
