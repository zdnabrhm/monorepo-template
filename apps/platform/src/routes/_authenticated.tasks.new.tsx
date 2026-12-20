import { createFileRoute } from "@tanstack/react-router";
import { TaskForm } from "@/modules/tasks/components/task-form";

export const Route = createFileRoute("/_authenticated/tasks/new")({
  beforeLoad: () => ({ breadcrumb: "New task" }),
  component: NewTaskPage,
});

function NewTaskPage() {
  return (
    <main className="flex flex-1 justify-center p-4">
      <TaskForm />
    </main>
  );
}
