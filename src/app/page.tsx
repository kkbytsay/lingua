import { Suspense } from "react";
import { UpcomingLessons } from "../components/lessons/UpcomingLessons";
import { Typography } from "@mui/material";
import { StudentsCount } from "../components/students/StudentsCount";

export default function Page() {
  return (
    <>
      <Typography
        variant="h2"
        component="h2"
        sx={{ fontSize: "28px", fontWeight: "700", color: "#0F172A" }}
      >
        Дашборд
      </Typography>
      <Typography variant="body1">
        Добрый день, Анна! Вот что происходит сегодня.
      </Typography>
      <Suspense fallback={<p>Загрузка данных...</p>}>
        <StudentsCount />
      </Suspense>

      <Suspense fallback={<p>Загрузка данных...</p>}>
        <UpcomingLessons />
      </Suspense>
    </>
  );
}
