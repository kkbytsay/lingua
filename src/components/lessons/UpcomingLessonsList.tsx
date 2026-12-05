import type { UpcomingLesson } from "@/src/lib/queries/lessons";

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  weekday: "short",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

const statusLabels: Record<UpcomingLesson["status"], string> = {
  PLANNED: "Запланирован",
  DONE: "Проведён",
  CANCELED: "Отменён",
};

type Props = {
  lessons: UpcomingLesson[];
};

export function UpcomingLessonsList({ lessons }: Props) {
  if (lessons.length === 0) {
    return (
      <p className="rounded-lg border border-black/10 p-4 text-sm opacity-60">
        Ближайших занятий нет
      </p>
    );
  }

  return (
    <ul className="divide-y divide-black/10 rounded-lg border border-black/10">
      {lessons.map((lesson) => (
        <li
          key={lesson.id}
          className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-medium">{lesson.title}</p>
            <p className="text-sm opacity-60">{lesson.student.name}</p>
          </div>

          <div className="text-sm sm:text-right">
            <p>{dateFormatter.format(lesson.startsAt)}</p>
            <p className="opacity-60">
              {lesson.duration} мин · {statusLabels[lesson.status]}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
